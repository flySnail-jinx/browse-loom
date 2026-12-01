# BrowseLoom · Chrome Web Store listing

Use the descriptions and matching screenshots below for the English and Simplified Chinese listings. They describe the extension in this checkout. Submit them with the version whose interface they show. [Public listing](https://chromewebstore.google.com/detail/browseloom/ellnlgnkehofpjbgceeaoobhbkinkcol)

## Product details

| Field | Value |
| --- | --- |
| Name in both languages | BrowseLoom |
| Category | Tools |
| Default language | English |
| Additional language | Simplified Chinese |

Chrome reads the name and short description from the package. Keep the manifest message references and both locale files when building the ZIP. Enter each long description in its own Store listing language. [English metadata](./extension/_locales/en/messages.json) · [简体中文元数据](./extension/_locales/zh_CN/messages.json)

## English

**Short description from the package**

```text
Organize tabs, bookmark pages, and save page collections locally. Includes screen cover and themes.
```

**Detailed description**

```text
Find an open tab, pick up yesterday’s research, or tidy your Chrome bookmarks from a new tab. BrowseLoom has two pages, Tabs and Bookmarks. Choose which one opens by default.

• Find and close tabs. View them by website or Chrome tab group, press / to search, and close duplicate tabs. Pinned tabs are protected during cleanup.
• Pick up where you left off. Save a single tab to Read later and close it. Save a whole window or all windows as a page collection and keep working. Reopen the collection together or restore its separate windows.
• Work with your existing Chrome bookmarks. Connect them when you choose, browse the folder tree in list or grid view, and search by title or URL. Add, edit, move or delete items with the actions menu. In browser order, drag items to reorder them or drop them into folders. Changes apply directly to Chrome and follow its sync settings. Deleting a folder also deletes its contents and requires confirmation.
• Keep the current page in view. Open the side panel to switch tabs, save a window, or reopen a recently closed tab or window. To search the web from a new tab, switch the search box to your browser’s default search engine.
• Choose a theme or a personal wallpaper, change how bookmark folders look, or cover the Tabs page with a clock before sharing your screen. The interface supports English and Simplified Chinese.

Upgrading from the old bookmark library? Preview the destination and confirm to copy supported bookmarks and folders into Chrome. Your old library, including notes and custom icons, stays available for JSON backup.

BrowseLoom requires no account and collects no analytics. Read later, page collections, preferences and personal wallpapers stay in your browser profile. Two network options are off by default. Turn on website icons to send site domains to icons.duckduckgo.com, or enable Baidu suggestions to send what you type in web search to suggestion.baidu.com. Local tab and bookmark searches stay on your device.
```

## 简体中文

**扩展包内的简短说明**

```text
整理标签页，收藏网页，保存网页合集。支持遮屏和主题切换，内容保存在本机。
```

**详细说明**

```text
从新标签页找到刚才打开的网页、接着读昨天的资料，或整理 Chrome 里已有的书签。BrowseLoom 提供「标签页」和「书签」两个页面，可以选择默认打开哪一个。

• 查找和清理标签页。按网站或 Chrome 标签组查看，按 / 搜索，集中关闭重复页面。批量清理会保留固定标签页。
• 留下稍后要看的网页。把单个标签页存入「稍后再看」并关闭，或把当前窗口、所有窗口存成「网页合集」，继续使用已打开的页面。下次可以一起打开合集，也可以按原来的窗口分别打开。
• 直接整理 Chrome 书签。按需授权后，可以沿文件夹树浏览，用列表或网格查看，按名称或网址搜索。从操作菜单新增、编辑、移动或删除条目，也可以在「浏览器顺序」下拖动排序或拖入文件夹。改动直接写入 Chrome，并按浏览器的同步设置生效。删除文件夹会同时删除其中的内容，操作前需要确认。
• 阅读时也能切换标签页。从侧边栏跳转到其他页面、保存窗口，或重新打开最近关闭的标签页和窗口。新标签页的搜索框也可以切换到浏览器默认搜索引擎，直接搜网页。
• 调整日常使用的外观。切换主题、导入个人壁纸、选择书签文件夹的图标样式和配色。分享屏幕前可以用时钟遮住标签页工作区。界面支持中文和英文。

如果曾使用旧版书签库，可以先查看目标文件夹，再确认将支持的书签和文件夹复制到 Chrome。旧库及其中的备注和自定义图标仍保留在本机，可导出 JSON 备份。

BrowseLoom 无需账号，不收集分析数据。「稍后再看」、网页合集、偏好和个人壁纸保存在本地浏览器中。两项联网选项均默认关闭。开启「联网取图标」后，网站域名会发送至 icons.duckduckgo.com。开启「百度建议」后，搜网页时输入的文字会发送至 suggestion.baidu.com。本地标签页和书签搜索始终在设备上完成。
```

## Screenshots and promotional images

Upload the five 1280 × 800 screenshots in the same order for each language. The READMEs use images from these same sets. Recreate the screenshots with `npm run capture:store-assets` when the interface changes. [Chrome Web Store image guidelines](https://developer.chrome.com/docs/webstore/best-listing#screenshots)

| Screenshot | English listing | 简体中文商店页 |
| --- | --- | --- |
| 1. Open tabs by website · 按网站整理标签页 | [English](./store-assets/browseloom-1-tabs.jpg) | [中文](./store-assets/zh-CN/browseloom-1-tabs.jpg) |
| 2. Chrome bookmarks and folder tree · 浏览器书签和文件夹树 | [English](./store-assets/browseloom-2-bookmarks.jpg) | [中文](./store-assets/zh-CN/browseloom-2-bookmarks.jpg) |
| 3. Native Chrome tab groups · Chrome 标签组 | [English](./store-assets/browseloom-3-groups.jpg) | [中文](./store-assets/zh-CN/browseloom-3-groups.jpg) |
| 4. Screen cover on the Tabs page · 标签页遮屏 | [English](./store-assets/browseloom-4-privacy.jpg) | [中文](./store-assets/zh-CN/browseloom-4-privacy.jpg) |
| 5. Appearance settings · 外观设置 | [English](./store-assets/browseloom-5-settings.jpg) | [中文](./store-assets/zh-CN/browseloom-5-settings.jpg) |

Use the shared icon and promotional tiles for both languages. After refreshing the bookmark screenshots, run `python3 scripts/build-store-promos.py` with Python 3 and Pillow to rebuild the tiles. [Chrome Web Store promotional images](https://developer.chrome.com/docs/webstore/images#promo)

| Store field | Shared asset |
| --- | --- |
| Store icon, 128 × 128 | [Extension icon](./extension/icons/icon128.png) |
| Small promo tile, 440 × 280 | [Small tile](./store-assets/promo-small-440x280.jpg) |
| Marquee promo tile, 1400 × 560 | [Marquee tile](./store-assets/promo-top-1400x560.jpg) |

## Privacy tab

**Single purpose**

```text
BrowseLoom helps people organize and return to their webpages by managing open tabs, native bookmarks and locally saved pages from a new tab or the side panel.
```

**Permission justifications**

| Permission | What BrowseLoom uses it for |
| --- | --- |
| `favicon` | Display Chrome’s own site icons beside native bookmarks using its internal favicon URL. |
| `search` | Submit an explicitly requested web search to Chrome’s configured default search engine. |
| `tabs` | Display open tab titles and URLs, focus tabs, save their addresses, close tabs and reopen saved pages. |
| `storage` | Save Read later, page collections, preferences, local activity counters, and legacy import progress. Keep quick-return tab and window IDs in session storage. |
| `tabGroups` | Display native Chrome tab groups and let the user create, update, collapse or ungroup them. |
| `sidePanel` | Open the tab manager alongside the current webpage. |
| `sessions` | Display and restore recently closed tabs and windows in the side panel. |
| `bookmarks` (optional) | Read and manage Chrome bookmarks when the user connects them. A confirmed legacy import creates entries in Chrome and retains the original local library. |
| `https://suggestion.baidu.com/*` (optional host) | With the user's permission, request suggestions for text entered in web-search mode. Turning suggestions off removes this access. |

**Data practices**

BrowseLoom uses tab titles and URLs, group metadata, recently closed entries, and connected bookmarks to show and manage pages. Extension-managed data stays in the browser profile. Chrome manages storage and sync for native bookmarks. BrowseLoom has no account, developer backend, analytics, advertising, or data sales.

Under **Settings → Data & privacy**, enabling **Fetch website icons** sends site domains to DuckDuckGo to retrieve icons. Under **Settings → Search**, enabling **Baidu suggestions** sends web-search input to Baidu without credentials. Both options start off. Submitting a web search sends the query to the browser’s default search provider. [Privacy policy](./PRIVACY.md)

## Links and package preparation

| Store field | Public URL |
| --- | --- |
| Homepage | [GitHub repository](https://github.com/flySnail-jinx/browse-loom) |
| Support | [Issue tracker](https://github.com/flySnail-jinx/browse-loom/issues) |
| Privacy policy | [Published policy](https://raw.githubusercontent.com/flySnail-jinx/browse-loom/main/PRIVACY.md) |

Before a package update, run `npm run validate` to rebuild the Chrome and Edge ZIPs and verify their packaged files against source. Select the Chrome ZIP for this listing and smoke-test the packaged extension. Its root includes the manifest, both locale directories and the license notices. [License](./LICENSE) · [Upstream attribution](./NOTICE)
