#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const extensionDir = join(root, 'extension');
const outputDir = process.env.SCREENSHOT_OUTPUT_DIR
  ? resolve(process.env.SCREENSHOT_OUTPUT_DIR)
  : join(root, 'store-assets');
const captureBackground = process.env.CAPTURE_BACKGROUND || 'mountain';
const captureCardOpacity = String(Math.min(100, Math.max(40, Math.round(Number(process.env.CAPTURE_CARD_OPACITY) || 85))));
const defaultChromeBin = join(root, 'tools/chrome-for-testing/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing');
const chromeBin = process.env.CHROME_BIN || defaultChromeBin;

if (!existsSync(chromeBin)) throw new Error(`Chrome for Testing binary not found: ${chromeBin}`);

class CdpPage {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.opened = new Promise((resolveOpen, rejectOpen) => {
      this.ws.addEventListener('open', resolveOpen, { once: true });
      this.ws.addEventListener('error', rejectOpen, { once: true });
    });
    this.ws.addEventListener('message', event => {
      const message = JSON.parse(event.data);
      if (!message.id || !this.pending.has(message.id)) return;
      const { resolve: resolveCommand, reject, timer } = this.pending.get(message.id);
      clearTimeout(timer);
      this.pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolveCommand(message.result);
    });
  }

  async send(method, params = {}, timeoutMs = 12000) {
    await this.opened;
    const id = this.nextId++;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolveCommand, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP timeout: ${method}`));
      }, timeoutMs);
      this.pending.set(id, { resolve: resolveCommand, reject, timer });
    });
  }

  async evaluate(expression, timeoutMs = 12000) {
    const result = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    }, timeoutMs);
    if (result.exceptionDetails) {
      throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text || 'Runtime evaluation failed');
    }
    return result.result?.value;
  }

  async waitFor(expression, timeoutMs = 12000) {
    const startedAt = Date.now();
    while (Date.now() - startedAt < timeoutMs) {
      try {
        if (await this.evaluate(`(async () => Boolean(await (${expression})))()`, 3000)) return;
      } catch {}
      await sleep(100);
    }
    throw new Error(`Timed out waiting for: ${expression}`);
  }

  close() {
    try { this.ws.close(); } catch {}
  }
}

function sleep(ms) {
  return new Promise(resolveSleep => setTimeout(resolveSleep, ms));
}

async function freePort() {
  const server = createServer();
  await new Promise(resolveListen => server.listen(0, '127.0.0.1', resolveListen));
  const port = server.address().port;
  await new Promise(resolveClose => server.close(resolveClose));
  return port;
}

async function fetchJson(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);
  return response.json();
}

async function waitForJson(url, timeoutMs = 15000) {
  const startedAt = Date.now();
  while (Date.now() - startedAt < timeoutMs) {
    try { return await fetchJson(url); } catch { await sleep(120); }
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function newTarget(port, url) {
  return fetchJson(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' });
}

async function findExtensionBase(port) {
  const target = await newTarget(port, 'chrome://newtab/');
  const page = new CdpPage(target.webSocketDebuggerUrl);
  try {
    await page.waitFor("globalThis.chrome?.runtime?.getManifest?.().name === 'BrowseLoom'");
    return await page.evaluate("new URL(chrome.runtime.getURL('index.html')).origin");
  } finally {
    page.close();
  }
}

async function runSeeder(port) {
  const child = spawn(process.execPath, [join(root, 'scripts/seed-chrome-test-data.mjs'), '--port', String(port), '--delay-ms', '30'], {
    cwd: root,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let output = '';
  child.stdout.on('data', chunk => { output += chunk; });
  child.stderr.on('data', chunk => { output += chunk; });
  const code = await new Promise(resolveExit => child.once('exit', resolveExit));
  if (code !== 0) throw new Error(output.trim() || `Seeder exited with ${code}`);
  process.stdout.write(output);
}

async function capture(page, directory, filename) {
  await page.waitFor('!document.documentElement.dataset.workspaceTransition');
  await page.evaluate(`(async () => {
    await document.fonts.ready;
    await Promise.allSettled(document.getAnimations()
      .filter(animation => animation.effect?.getTiming().iterations !== Infinity)
      .map(animation => animation.finished));
  })()`);
  const result = await page.send('Page.captureScreenshot', {
    format: 'jpeg',
    quality: 92,
    fromSurface: true,
    captureBeyondViewport: false,
  }, 20000);
  const path = join(directory, filename);
  await writeFile(path, Buffer.from(result.data, 'base64'));
  console.log(`Captured ${filename}`);
}

async function stopChrome(chrome) {
  if (!chrome || chrome.exitCode != null) return;
  const exited = new Promise(resolveExit => chrome.once('exit', resolveExit));
  chrome.kill('SIGTERM');
  await Promise.race([exited, sleep(2000)]);
  if (chrome.exitCode == null) chrome.kill('SIGKILL');
}

// These folders and links are created only in the temporary capture profile.
async function seedBookmarks(language) {
  const title = (en, zh) => language === 'zh' ? zh : en;
  const bar = (await chrome.bookmarks.getTree())[0].children[0];
  const workspace = await chrome.bookmarks.create({ parentId: bar.id, title: title('Web studio', '网页工作室') });
  const sections = [
    [title('Design kits', '设计资源'), [
      ['Material Design', 'https://m3.material.io/'],
      ['USWDS', 'https://designsystem.digital.gov/'],
    ]],
    [title('Accessibility', '无障碍设计'), [
      [title('Accessibility tutorials', '无障碍教程'), 'https://www.w3.org/WAI/tutorials/'],
      ['ARIA Authoring Practices', 'https://www.w3.org/WAI/ARIA/apg/'],
    ]],
    [title('Typography', '字体排印'), [
      ['Google Fonts', 'https://fonts.google.com/'],
      ['Adobe Fonts', 'https://fonts.adobe.com/'],
    ]],
  ];
  for (const [name, links] of sections) {
    const folder = await chrome.bookmarks.create({ parentId: workspace.id, title: name });
    for (const [name, url] of links) {
      await chrome.bookmarks.create({ parentId: folder.id, title: name, url });
    }
  }
  const links = [
    [title('MDN Web Docs', 'MDN Web 文档'), 'https://developer.mozilla.org/'],
    [title('Chrome for Developers', 'Chrome 开发者文档'), 'https://developer.chrome.com/docs/extensions/'],
    [title('Web platform courses', 'Web 平台课程'), 'https://web.dev/learn/'],
    [title('BrowseLoom on GitHub', 'BrowseLoom 项目'), 'https://github.com/flySnail-jinx/browse-loom'],
  ];
  for (const [name, url] of links) {
    await chrome.bookmarks.create({ parentId: workspace.id, title: name, url });
  }
  const reading = await chrome.bookmarks.create({ parentId: bar.id, title: title('Reading list', '阅读清单') });
  await chrome.bookmarks.create({ parentId: reading.id, title: 'GitHub Blog', url: 'https://github.blog/' });
  return { workspace: workspace.id, count: sections.length + links.length };
}

// Use ordinary user-facing names for the shared QA seeder's saved data.
async function labelDemoItems(language) {
  const title = (en, zh) => language === 'zh' ? zh : en;
  const groupNames = {
    'Research - Chrome APIs': title('Browser APIs', '浏览器接口'),
    'Build - BrowseLoom': title('BrowseLoom project', 'BrowseLoom 项目'),
    'Duplicates': title('Web development', '网页开发'),
    'Saved-ish Reading': title('Weekend reading', '周末阅读'),
  };
  for (const group of await chrome.tabGroups.query({})) {
    if (groupNames[group.title]) await chrome.tabGroups.update(group.id, { title: groupNames[group.title] });
  }
  const { deferred, savedSessions } = await chrome.storage.local.get(['deferred', 'savedSessions']);
  const pages = {
    'seed-deferred-permissions': title('Choosing extension permissions', '如何选择扩展权限'),
    'seed-deferred-side-panel': title('A guide to the side panel', '侧边栏开发指南'),
    'seed-deferred-store-policy': title('Chrome Web Store privacy guide', 'Chrome 商店隐私指南'),
  };
  const collections = {
    'seed-session-manual-regression': title('Browser API references', '浏览器接口参考'),
    'seed-session-store-assets': title('Publishing a Chrome extension', '发布 Chrome 扩展'),
  };
  for (const page of deferred) {
    if (pages[page.id]) page.title = pages[page.id];
  }
  for (const session of savedSessions) {
    if (collections[session.id]) session.name = session.title = session.group = collections[session.id];
  }
  await chrome.storage.local.set({ deferred, savedSessions });
}

async function captureLocale(loadedExtension, staging, language) {
  const directory = join(staging, 'images', language === 'zh' ? 'zh-CN' : '');
  await mkdir(directory, { recursive: true });
  const port = await freePort();
  const profile = join(staging, 'profile-' + language);
  const chrome = spawn(chromeBin, [
    `--user-data-dir=${profile}`,
    `--remote-debugging-port=${port}`,
    '--remote-allow-origins=*',
    `--load-extension=${loadedExtension}`,
    `--disable-extensions-except=${loadedExtension}`,
    '--disable-background-networking',
    '--disable-component-update',
    '--disable-default-apps',
    '--disable-sync',
    '--metrics-recording-only',
    '--no-first-run',
    '--no-default-browser-check',
    '--hide-scrollbars',
    `--lang=${language === 'zh' ? 'zh-CN' : 'en-US'}`,
    ...(process.platform === 'darwin' ? ['-AppleLanguages', language === 'zh' ? '(zh-Hans)' : '(en-US)'] : []),
    '--window-size=1280,800',
    '--headless=new',
  ], { stdio: ['ignore', 'ignore', 'pipe'] });

  let page;
  try {
    await waitForJson(`http://127.0.0.1:${port}/json/version`);
    const extensionBase = await findExtensionBase(port);
    await runSeeder(port);

    const target = await newTarget(port, `${extensionBase}/index.html`);
    page = new CdpPage(target.webSocketDebuggerUrl);
    await page.send('Emulation.setEmulatedMedia', { features: [
      { name: 'prefers-reduced-motion', value: 'reduce' },
      { name: 'prefers-color-scheme', value: 'light' },
    ] });
    await page.send('Runtime.enable');
    await page.send('Page.enable');
    await page.send('Page.navigate', { url: `${extensionBase}/index.html` });
    await page.send('Emulation.setDeviceMetricsOverride', {
      width: 1280,
      height: 800,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await page.waitFor(`location.href.startsWith(${JSON.stringify(`${extensionBase}/index.html`)})`);
    await page.waitFor('document.readyState === "complete"');
    await page.evaluate(`(${labelDemoItems.toString()})(${JSON.stringify(language)})`);
    const bookmarkFolder = await page.evaluate(`(${seedBookmarks.toString()})(${JSON.stringify(language)})`);
    await page.evaluate(`(async () => {
      localStorage.setItem('tab-out-language', ${JSON.stringify(language)});
      localStorage.setItem('tab-out-theme', 'white');
      localStorage.setItem('tab-out-background', ${JSON.stringify(captureBackground)});
      localStorage.setItem('tab-out-card-opacity', ${JSON.stringify(captureCardOpacity)});
      const currentTab = await chrome.tabs.getCurrent();
      const dashboardUrl = chrome.runtime.getURL('index.html');
      const dashboardTabs = await chrome.tabs.query({});
      // macOS Chrome can also open the AppleLanguages argument as its first tab.
      const startupUrls = ['http://(en-us)/', 'http://(zh-hans)/'];
      const extraTabIds = dashboardTabs
        .filter(tab => tab.id !== currentTab?.id && (
          tab.url?.startsWith(dashboardUrl) || tab.url === 'chrome://newtab/' || startupUrls.includes(tab.url)
        ))
        .map(tab => tab.id)
        .filter(Number.isFinite);
      if (extraTabIds.length) await chrome.tabs.remove(extraTabIds);
      await chrome.storage.local.set({
        viewMode: 'domain',
        privacyMode: false,
        privacySettings: {
          clock: true,
          date: true,
          motto: true,
          mottoText: ${JSON.stringify(language === 'zh' ? '休息一会儿，看看远山。' : 'Take a moment for the view.')},
          externalFavicons: false,
        },
      });
    })()`);
    await page.send('Page.reload', { ignoreCache: true });
    await page.waitFor('document.readyState === "complete"');
    await page.waitFor('window.SuperTabOutBookmarks && document.body.dataset.workspace === "tabs"');
    await page.waitFor(`document.querySelector('[data-action="switch-view"][data-view="domain"]')`);
    await page.evaluate(`document.querySelector('[data-action="switch-view"][data-view="domain"]').click()`);
    await page.waitFor('document.querySelectorAll("#openTabsMissions .domain-card").length >= 5', 90000);
    await page.waitFor(`document.documentElement.dataset.lang === ${JSON.stringify(language)}`);
    await page.waitFor(`document.documentElement.dataset.background === ${JSON.stringify(captureBackground)}`);
    await capture(page, directory, 'browseloom-1-tabs.jpg');

    await page.evaluate(`document.querySelector('[data-workspace-switch="bookmarks"]').click()`);
    await page.waitFor('document.body.dataset.workspace === "bookmarks"');
    const folderSelector = `#bookmarkLibraryNav [data-native-folder="${bookmarkFolder.workspace}"]`;
    await page.waitFor(`document.querySelector(${JSON.stringify(folderSelector)})`);
    await page.evaluate(`document.querySelector(${JSON.stringify(folderSelector)}).click()`);
    await page.evaluate(`document.querySelector('[data-bookmark-view="list"]').click()`);
    await page.waitFor(`document.querySelectorAll('#bookmarkList .native-item').length === ${bookmarkFolder.count}`);
    await page.waitFor(`[...document.querySelectorAll('#bookmarkList img')].filter(img => img.getBoundingClientRect().top < innerHeight).every(img => img.complete)`);
    await page.evaluate(`document.querySelector('#bookmarkList .native-item:not(.native-folder-item) [data-native-manage]').click()`);
    await page.waitFor('document.querySelector("#nativeContextMenu [data-choice=edit]")?.getBoundingClientRect().height > 0');
    await capture(page, directory, 'browseloom-2-bookmarks.jpg');
    await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' });
    await page.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape' });
    await page.waitFor('!document.querySelector("#nativeContextMenu")');

    await page.evaluate(`document.querySelector('[data-workspace-switch="tabs"]').click()`);
    await page.waitFor('document.body.dataset.workspace === "tabs"');
    await page.evaluate(`document.querySelector('[data-action="switch-view"][data-view="group"]')?.click()`);
    await page.waitFor('document.querySelectorAll("#openTabsMissions .group-card").length === 4', 90000);
    await capture(page, directory, 'browseloom-3-groups.jpg');

    await page.evaluate(`document.querySelector('#privacyToggle').click()`);
    await page.waitFor('document.body.classList.contains("privacy-mode")');
    await page.waitFor('document.querySelector("#privacyTime")?.textContent.trim().length > 0');
    await capture(page, directory, 'browseloom-4-privacy.jpg');

    await page.evaluate(`document.querySelector('#privacyToggle').click()`);
    await page.waitFor('!document.body.classList.contains("privacy-mode")');
    await page.evaluate(`document.querySelector('#privacySettingsBtn').click()`);
    await page.waitFor('document.querySelector("#privacySettings").getBoundingClientRect().width > 0');
    await page.evaluate(`const appearance = document.querySelector('#settingsTabAppearance'); appearance.focus(); appearance.click()`);
    await page.waitFor('document.querySelector("#settingsPaneAppearance").classList.contains("active")');
    await page.waitFor("document.querySelector('#extensionVersion')?.innerText === 'v' + chrome.runtime.getManifest().version");
    console.log(`Settings displays ${await page.evaluate("document.querySelector('#extensionVersion').innerText")}`);
    await capture(page, directory, 'browseloom-5-settings.jpg');
  } finally {
    page?.close();
    await stopChrome(chrome);
  }
}

async function main() {
  const staging = await mkdtemp(join(tmpdir(), 'browseloom-store-capture-'));
  try {
    // Headless Chrome cannot accept an optional-permission prompt. Match the
    // connected user state in a disposable copy, as in test:bookmarks.
    const loadedExtension = join(staging, 'extension');
    await cp(extensionDir, loadedExtension, { recursive: true });
    const manifestPath = join(loadedExtension, 'manifest.json');
    const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
    if (manifest.optional_permissions.includes('bookmarks')) {
      manifest.permissions.push('bookmarks');
      manifest.optional_permissions = manifest.optional_permissions.filter(permission => permission !== 'bookmarks');
      await writeFile(manifestPath, JSON.stringify(manifest));
    }
    for (const language of ['en', 'zh']) {
      console.log(`Capturing ${language} listing`);
      await captureLocale(loadedExtension, staging, language);
    }
    // A failed browser run leaves both previous galleries intact.
    await cp(join(staging, 'images'), outputDir, { recursive: true });
    console.log(`Saved both galleries to ${outputDir}`);
  } finally {
    await rm(staging, { recursive: true, force: true, maxRetries: 3 });
  }
}

main().catch(error => {
  console.error(`[BrowseLoom Screenshot Capture] ${error.stack || error}`);
  process.exit(1);
});
