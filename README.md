<div align="center">

<img src="./brand/browseloom-mark.png" alt="BrowseLoom logo" width="80">

<h1>BrowseLoom</h1>

English · <a href="./README.zh-CN.md">简体中文</a> · <a href="./CHANGELOG.md">Changelog</a>

</div>

BrowseLoom turns Chrome’s new tab page into a place to find an open tab, return to a folder of bookmarks, or save a set of pages to reopen together. The side panel gives you access to your tabs while you read another page.

**[Install from the Chrome Web Store](https://chromewebstore.google.com/detail/browseloom/ellnlgnkehofpjbgceeaoobhbkinkcol)** · [Load from source](#load-from-source) · [Privacy policy](./PRIVACY.md)

![Open tabs arranged by website in the BrowseLoom new tab page](./store-assets/browseloom-1-tabs.jpg)

The screenshots show the extension in this repository. Choose **Tabs** or **Bookmarks** under **Settings → General → Default page** to pick where a new tab starts.

## Find and organize tabs

- **Switch to an open page.** Use **By website** to browse by site, or **By group** when you have Chrome Tab Groups. Press `/` to search. For example, `domain:github.com` filters by site and `group:research` by group name. Use `url:` to match part of an address or `saved:true` to find saved items.
- **Clear duplicate tabs.** Close extra copies of the same URL while keeping one open. Pinned tabs stay out of duplicate cleanup and bulk-close actions.
- **Keep something for later.** **Read later** saves a page’s address and closes the tab. To pick up a whole project later, save the current window or all windows as a **Page collection**. Saving a collection keeps the windows open. Reopen it in the current window or recreate its saved windows.
- **Work from the side panel.** Search tabs, Read later, and collections, switch to a tab, or reopen a recently closed tab or window.

![Chrome Tab Groups displayed on the new tab page](./store-assets/browseloom-3-groups.jpg)

## Use your Chrome bookmarks

Open **Bookmarks** and choose **Connect browser bookmarks**. Once you grant access, the folder tree shows the bookmarks from your Chrome profile. Use the folder tree or breadcrumbs to navigate, switch between list and grid, or search all folders by title or URL. A search result can take you straight to its folder. By default, the workspace remembers your last folder and layout.

![The native bookmark workspace with its folder tree, nested folders and saved links](./store-assets/browseloom-2-bookmarks.jpg)

- Open **…** inside a writable folder to add a bookmark or folder. Use an item’s **…** or right-click it to edit, rename, move, or delete it.
- In **Browser order**, drag an item to another item’s edge to reorder it. Drop it in the center of a folder to move it inside.
- Edits apply directly to Chrome bookmarks. Deleting a folder asks for confirmation and includes its contents. Chrome controls whether those changes sync to other devices. You can remove BrowseLoom’s bookmark access in **Settings → Data & privacy**.

**Upgrading from an older version?** If you have **Old extension bookmarks**, choose **Import into Chrome**, review the destination and counts, then select **Import all**. The import copies supported entries into a dedicated folder, preserving categories, folders, and repeated URLs. You can resume an interrupted import. Notes and custom icons stay in the original local library. Use **Export backup** to keep them before uninstalling.

## Appearance, search and privacy

Choose English or Simplified Chinese in **Settings → Appearance**. Pick a theme, change folder icons, or use the built-in backgrounds, including Snow peaks. You can also add up to ten local JPEG, PNG, or WebP wallpapers. Before screen sharing, click the lock on the Tabs page to cover the dashboard. **Settings → Screen cover** controls the clock, date, and display text.

| Screen cover | Appearance settings |
| --- | --- |
| ![The dashboard covered for screen sharing](./store-assets/browseloom-4-privacy.jpg) | ![Appearance settings for the new tab page](./store-assets/browseloom-5-settings.jpg) |

Read later, collections, preferences and personal wallpapers stay in your browser profile. BrowseLoom requires no account and collects no telemetry. Search starts in the current workspace. Switching to web search sends the submitted query to your browser’s default search engine. Two optional services are off by default. Enabling external icons sends site domains to DuckDuckGo. Enabling Baidu suggestions sends text typed in web search to Baidu. [Privacy policy and permissions](./PRIVACY.md)

## Shortcuts

| Shortcut | Action |
| --- | --- |
| `/` | Focus search on the Tabs or Bookmarks page |
| `←` / `→` | Switch to Bookmarks / Tabs when no control has focus |
| `Esc` | On the Tabs page, clear focused search or toggle the screen cover when no field or menu is active |
| `Ctrl+Shift+G` (`⌘+Shift+G` on Mac) | Switch between website and group views when Chrome groups exist |
| `Ctrl+Shift+Y` (`⌘+Shift+Y` on Mac) | Open the side panel |
| `Ctrl+Shift+D` (also Control on Mac) | Open Bookmarks with instructions for saving the current page using Chrome’s bookmark star |
| `Ctrl+Shift+Z` (also Control on Mac) | Switch between BrowseLoom and the tab you opened from it |

In Chrome’s address bar, type `loom`, press Tab, then enter a search term, `panel` to open the side panel, or `save-session` to save this window. Browser shortcut assignments are available at `chrome://extensions/shortcuts`.

## Load from source

Chrome 116 or newer is required. The extension loads directly from the repository.

1. Clone the project with `git clone https://github.com/flySnail-jinx/browse-loom.git`.
2. Open `chrome://extensions`, enable **Developer mode**, then click **Load unpacked**.
3. Select the `extension/` directory inside the clone and open a new tab.

To update, run `git pull` in the clone and click **Reload** on the extension card. Chrome is the supported browser. Edge and Brave may work where they provide the same Manifest V3 APIs.

### Development and verification

| Command | What it does |
| --- | --- |
| `npm test` | Run the unit tests |
| `npm run dev:host` | Launch Chrome for Testing with a separate profile and demo tabs |
| `npm run test:browser` | Check the dashboard, side panel, search and settings in Chrome for Testing |
| `npm run test:bookmarks` | Exercise the native bookmark workspace in Chrome for Testing |
| `npm run capture:store-assets` | Capture the screenshots used here and in the store listing |
| `npm run validate` | Rebuild the Chrome and Edge ZIPs in `dist/` and check their contents against the source |

Use Node.js 22 or newer for browser tests and screenshot capture. Set `CHROME_BIN` to the Chrome for Testing executable if it is outside the default location under `tools/chrome-for-testing/`. Use `npm run dev:host -- --no-seed-tabs` to launch without demo tabs. [Store listing copy and assets](./STORE_LISTING.md)

## Attribution and license

BrowseLoom is licensed under Apache-2.0. It derives from Sivan’s [Super Tab Out](https://github.com/SivanCola/super-tab-out) (Apache-2.0), which includes portions of Zara Zhang’s [Tab Out](https://github.com/zarazhangrui/tab-out) (MIT). Keep the upstream notices with redistributed copies. [License](./LICENSE) · [Attribution notices](./NOTICE) · [Third-party notices](./extension/THIRD_PARTY_NOTICES.txt)
