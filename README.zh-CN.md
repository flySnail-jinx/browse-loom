<div align="center">

<img src="./brand/browseloom-mark.png" alt="BrowseLoom 标志" width="80">

<h1>BrowseLoom</h1>

<a href="./README.md">English</a> · 简体中文 · <a href="./CHANGELOG.zh-CN.md">更新日志</a>

</div>

BrowseLoom 把 Chrome 新标签页变成整理网页的地方。你可以找回已经打开的页面，浏览 Chrome 书签，或把一个项目的网页存成合集，下次一起打开。阅读网页时，也可以从侧边栏切换标签页。

**[从 Chrome 应用商店安装](https://chromewebstore.google.com/detail/browseloom/ellnlgnkehofpjbgceeaoobhbkinkcol?hl=zh-CN)** · [从源码安装](#从源码安装) · [隐私政策](./PRIVACY.md)

![BrowseLoom 新标签页按网站列出已打开的网页](./store-assets/zh-CN/browseloom-1-tabs.jpg)

截图展示本仓库的扩展界面。在「设置 → 常规 → 默认页面」选择「标签页」或「书签」，就能决定新标签页打开时先显示哪一页。

## 查找和整理标签页

- **切回已打开的网页。** 用「按网站」查找同一网站的页面。已有 Chrome 标签页组时，也可以切换到「按分组」。按 `/` 开始搜索，例如输入 `domain:github.com` 按网站筛选，或输入 `group:research` 按分组名筛选。用 `url:` 可匹配部分网址，用 `saved:true` 可查找已保存的条目。
- **清理重复页。** 同一网址开了多次时，可以保留一份，关闭其余副本。清理重复页和批量关闭都会跳过已固定的标签页。
- **把网页留到下次。** 加入「稍后再看」会先保存网址，再关闭该标签页。想保留整个项目时，可以把当前窗口或所有窗口存为「网页合集」，并继续使用原窗口。恢复时可在当前窗口打开，也可以按保存时的窗口分开打开。
- **边读边找。** 在侧边栏搜索标签页、稍后再看和网页合集，切换到另一页，也可重新打开最近关闭的标签页或窗口。

![BrowseLoom 显示 Chrome 原生标签页组](./store-assets/zh-CN/browseloom-3-groups.jpg)

## 使用 Chrome 原生书签

打开「书签」，点击「连接浏览器书签」并授权，就能看到当前 Chrome 配置中的书签。通过文件夹树或顶部路径导航，在列表与网格之间切换，或按名称、网址跨文件夹搜索。搜索结果里的「所在文件夹」可以直接带你回到书签的位置。下次打开时，默认会恢复上次浏览的文件夹和布局。

![原生书签页的文件夹树、子文件夹和已保存的网址](./store-assets/zh-CN/browseloom-2-bookmarks.jpg)

- 在可写的文件夹里打开「…」，就能新增书签或文件夹。点击某一项的「…」或右键，可编辑书签、重命名文件夹、移动或删除。
- 在「浏览器顺序」下，拖到相邻项目的边缘可以调整顺序，拖到文件夹中央可以移入。
- 这些操作直接修改 Chrome 书签。删除文件夹需确认，其中的子文件夹和书签也会删除。是否同步到其他设备由 Chrome 决定。可在「设置 → 数据隐私」取消书签授权。

**从旧版升级？** 如果有「旧插件书签」，选择「直接导入 Chrome」，核对目标位置和数量后点击「全部导入」。支持的条目会复制到专用文件夹，原有分类、目录结构和重复网址都会保留。导入中断后可以继续。备注和自定义图标留在旧库里，卸载前可用「导出备份」将它们保存下来。

## 外观、搜索与隐私

在「设置 → 外观」可以切换简体中文和英文，选择主题、文件夹图标和「雪峰」等内置背景，也可以添加最多十张本地 JPEG、PNG 或 WebP 壁纸。共享屏幕前，点击标签页右上角的锁即可遮住页面内容。「设置 → 遮屏」可调整时钟、日期和显示文字。

| 遮屏 | 外观设置 |
| --- | --- |
| ![共享屏幕时遮住标签页内容](./store-assets/zh-CN/browseloom-4-privacy.jpg) | ![新标签页的外观设置](./store-assets/zh-CN/browseloom-5-settings.jpg) |

稍后再看、网页合集、偏好和个人壁纸都保存在浏览器本地。BrowseLoom 无需注册账号，也不收集遥测数据。搜索框默认查找当前工作区，切换到搜网页后，提交的查询会交给浏览器的默认搜索引擎。两个联网选项默认关闭。开启外部网站图标会把网站域名发给 DuckDuckGo，开启百度建议会把搜网页时输入的文字发给百度。[隐私政策与权限说明](./PRIVACY.md)

## 快捷操作

| 快捷键 | 操作 |
| --- | --- |
| `/` | 聚焦标签页或书签页的搜索框 |
| `←` / `→` | 焦点未停在控件上时，向左切到书签，向右切回标签页 |
| `Esc` | 在标签页清空当前搜索框，未在输入或操作菜单时切换遮屏 |
| `Ctrl+Shift+G`（Mac 用 `⌘+Shift+G`） | 已有 Chrome 标签页组时，在按网站和按分组之间切换 |
| `Ctrl+Shift+Y`（Mac 用 `⌘+Shift+Y`） | 打开侧边栏 |
| `Ctrl+Shift+D`（Mac 同样用 Control） | 打开书签页，查看如何用 Chrome 的星标收藏当前网页 |
| `Ctrl+Shift+Z`（Mac 同样用 Control） | 在 BrowseLoom 和从中打开的标签页之间往返 |

在 Chrome 地址栏输入 `loom`，按 Tab，再输入关键词即可搜索。也可输入 `panel` 打开侧边栏，或输入 `save-session` 保存当前窗口。扩展快捷键可在 `chrome://extensions/shortcuts` 查看或修改。

## 从源码安装

需要 Chrome 116 或更高版本，扩展可以直接从仓库加载。

1. 运行 `git clone https://github.com/flySnail-jinx/browse-loom.git` 克隆仓库。
2. 打开 `chrome://extensions`，开启「开发者模式」，点击「加载已解压的扩展程序」。
3. 选择仓库中的 `extension/` 文件夹，再打开一个新标签页。

后续更新时可在仓库目录运行 `git pull`，然后在扩展卡片上点击「重新加载」。项目支持 Chrome，具备相同 Manifest V3 API 的 Edge 和 Brave 也可能可用。

### 开发与验证

| 命令 | 用途 |
| --- | --- |
| `npm test` | 运行单元测试 |
| `npm run dev:host` | 用独立测试配置启动 Chrome for Testing 并创建演示标签页 |
| `npm run test:browser` | 在 Chrome for Testing 中验证标签页、侧边栏、搜索和设置 |
| `npm run test:bookmarks` | 在 Chrome for Testing 中验证原生书签操作 |
| `npm run capture:store-assets` | 生成 README 和商店说明共用的截图 |
| `npm run validate` | 在 `dist/` 中重新打包 Chrome、Edge ZIP 并逐项核对源码 |

浏览器测试和截图脚本可使用 Node.js 22 或更新版本。如 Chrome for Testing 的可执行文件不在默认的 `tools/chrome-for-testing/` 目录下，可用 `CHROME_BIN` 指定。运行 `npm run dev:host -- --no-seed-tabs` 可跳过演示标签页。[商店文案与素材](./STORE_LISTING.md)

## 署名与许可

BrowseLoom 采用 Apache-2.0 许可证，基于 Sivan 的 [Super Tab Out](https://github.com/SivanCola/super-tab-out)（Apache-2.0）开发。上游项目包含 Zara Zhang 的 [Tab Out](https://github.com/zarazhangrui/tab-out)（MIT）的部分代码。再分发时请保留上游声明。[许可证](./LICENSE) · [署名声明](./NOTICE) · [第三方声明](./extension/THIRD_PARTY_NOTICES.txt)
