# ANI-RSS 桌面端

[ani-rss-desktop](https://github.com/wushuo894/ani-rss-desktop) 用于在个人电脑上图形化管理本机的 ANI-RSS 服务，支持启停与更新服务、管理 JDK 25、查看实时日志、订阅数量与下载状态。启动服务后，通过 **概览 → 打开 Web UI** 即可添加订阅和配置下载器。

<!-- 截图跟随文档站主题，优先使用 AVIF -->
<picture class="light-only">
  <source srcset="../image/screenshot/desktop.avif" type="image/avif">
  <img src="../image/screenshot/desktop.webp" alt="ani-rss-desktop 浅色界面截图" loading="eager">
</picture>
<picture class="dark-only">
  <source srcset="../image/screenshot/desktop-dark.avif" type="image/avif">
  <img src="../image/screenshot/desktop-dark.webp" alt="ani-rss-desktop 深色界面截图" loading="eager">
</picture>

::: tip 从旧版桌面安装包迁移
后续版本中，ANI-RSS 主项目将停止发布各平台的桌面安装包，Windows、macOS 和 Linux 的桌面端将统一由 **ani-rss-desktop** 提供。

现有桌面用户按本文安装后，只需先停止旧实例，再前往 **启动设置 → 配置与数据目录** 指向原有 ANI-RSS 数据目录并保存，即可无缝保留全部配置和订阅。
:::

## 下载与安装

### 快速安装（推荐）

按当前操作系统复制对应命令执行，脚本或包管理器会自动安装最新正式版：

::: code-group

```sh [macOS (Homebrew)]
# 适用于 Apple Silicon（macOS 12 及以上）
brew install --cask wushuo894/tap/ani-rss-desktop

# 后续升级
brew upgrade --cask wushuo894/tap/ani-rss-desktop
```

```powershell [Windows x64 (PowerShell)]
# 自动校验安装包 SHA-256，安装完成后自动启动（需 WebView2 Runtime）
irm https://github.com/wushuo894/ani-rss-desktop/releases/latest/download/install.ps1 | iex
```

```sh [Linux x86_64 (Shell)]
# 使用普通用户在终端运行，安装后可从应用菜单启动
curl -fsSL https://github.com/wushuo894/ani-rss-desktop/releases/latest/download/install.sh | sh
```

:::

### 手动下载安装包

也可以直接前往 [桌面端最新发行页](https://github.com/wushuo894/ani-rss-desktop/releases/latest) 的 **Assets** 按平台下载（下表 `<版本>` 对应发行版本号）：

| 平台 | 文件名 | 安装与启动方式 |
| --- | --- | --- |
| macOS Apple Silicon (`arm64`) | `ani-rss-desktop-<版本>-arm64.dmg` | 打开磁盘映像，将应用拖入「应用程序」后再启动 |
| Windows x64 (`amd64`) | `ani-rss-desktop.exe` | 下载后直接运行（需要 WebView2 Runtime） |
| Debian / Ubuntu (`amd64`) | `ani-rss-desktop_<版本>_amd64.deb` | 运行 `sudo apt install ./ani-rss-desktop_<版本>_amd64.deb` |
| Fedora / RPM (`amd64`) | `ani-rss-desktop-<版本>-1.x86_64.rpm` | 运行 `sudo dnf install ./ani-rss-desktop-<版本>-1.x86_64.rpm` |

::: info 系统运行依赖
- **Windows**：需要系统已安装 WebView2 Runtime（Windows 11 默认内置）。
- **Linux**：需要 **GTK 3** 与 **WebKitGTK 4.1**，显示系统托盘图标还需 **AppIndicator** 支持。
- 详细依赖说明见 MyGo 文档：[系统依赖](https://mygo.run/docs/getting-started#install) · [托盘支持](https://mygo.run/docs/menus#tray-icons)。
:::

## 首次启动

按以下 4 步即可完成初始化并开始追番：

1. **配置 Java 25**：打开 **JDK 管理**，选用自动扫描发现的 Java 25 或更新版本（桌面端会自动检查 `JAVA_HOME`、`PATH` 与 macOS 系统登记的默认 JDK，也支持点击 **扫描本机** 或 **手动添加**）。
2. **一键下载 JDK（如本机无 Java 25）**：在 **下载 Eclipse Temurin** 中选择 Java 25 发行版并点击 **下载 JDK**；若此前已选用其他 JDK，下载后点击新条目旁的 **选用**（下次启动生效）。
3. **指定数据目录（迁移用户）**：如需复用已有订阅，请先停止旧的 ANI-RSS 实例，在 **启动设置 → 配置与数据目录** 选定原目录并保存。
4. **启动服务**：在 **概览** 点击 **启动**。若本机缺少 `ani-rss.jar`，桌面端会自动联网下载并校验文件大小与 SHA-256。运行后点击 **打开 Web UI**，按 [快速开始](/start) 完成下载器与订阅配置。

::: info JDK 删除与移除说明
- 桌面端内置下载的 JDK 可执行 **删除**（同步清理本地安装文件）；
- 手动添加或自动发现的 JDK 仅执行 **移除**（从列表中移除记录，不删本地文件）；
- 移除当前正在使用的 JDK 前，请先停止服务，或切换到其他 JDK 后再重启。
:::

## 启动设置

| 设置项 | 默认值与说明 |
| --- | --- |
| 配置与数据目录 | 默认 `~/ani-rss/`，对应服务的 `--config`，存放 `config.v2.json`、订阅数据与日志 |
| 服务端口与绑定 IP | 默认 `7789` 与 `0.0.0.0`；将绑定 IP 改为 `127.0.0.1` 可仅限本机访问 |
| Java 虚拟机 | 支持自定义初始堆内存、最大堆内存与额外 JVM 参数（每行一项） |
| Swagger 与 MCP | 默认关闭；开启并重启服务后，可直接打开 Swagger 文档或复制 MCP 接入地址 |
| 登录时启动 | 登录系统时自动启动桌面端与 ANI-RSS 服务（macOS 需从「应用程序」内的 `.app` 打开注册登录项） |

- **桌面端配置文件路径**：`~/ani-rss-desktop/settings.json`（Windows 为 `%USERPROFILE%\ani-rss-desktop\settings.json`）。
- 修改参数后，可点击 **查看启动命令** 预览或复制实际启动命令，点击 **保存设置** 留待下次生效，或点击 **保存并重启** 立即应用。

## 概览、日志与常用功能

- **概览**：自动读取运行中实例 `config.v2.json` 里的 `apiKey`，免登录展示订阅数量与下载任务（打开 Web UI 时仍遵循 [安全设置](/config/security) 的访问控制）。若提示 API Key 缺失，请核对启动设置中的数据目录是否正确。
- **日志**：实时查看 Java 进程输出，支持搜索、复制与一键打开日志目录；刷新后自动滚动到底部。
- **重设登录密码**：在 **启动设置 → 桌面与账户 → 重设密码** 中可直接修改 Web UI 用户名与新密码（明文单次输入，无需手动改配置文件）；服务运行时保存会自动重启应用生效。
- **外观切换**：主窗口与托盘快捷面板默认跟随系统外观，也可点击主窗口侧栏底部的主题按钮在 **跟随系统 / 浅色 / 深色** 间循环切换，两处界面同步生效并持久化记住选择。
- **ANI-RSS 服务更新**：可在 **概览 → 检查更新** 升级后端 `ani-rss.jar`；支持桌面端自更新对接的后端版本也可从 Web UI 或定时任务发起更新，桌面端会在 Java 退出后替换 JAR 并自动重启。

## 托盘快捷面板

快捷面板集中展示了服务状态、版本号与操作进度，支持快速 **打开 Web UI**、**启动 / 重启 / 停止服务**、**显示主窗口**、**检查桌面端更新** 与 **退出桌面端**。

- **呼出与收起**：macOS 和 Windows 左/右键点击托盘图标均可打开快捷面板；Linux 受 AppIndicator 限制，需从托盘菜单点击 **打开快捷面板**。点击面板外部或按 `Esc` 即可收起。
- **后台常驻**：托盘可用时，关闭主窗口会自动收起到托盘，ANI-RSS 服务继续在后台运行；如需完全停止服务与桌面端，请选择 **退出桌面端**。

## 桌面端更新

可在 **启动设置 → 桌面与账户 → 桌面端更新** 或托盘快捷面板中手动检查更新。支持应用内更新的安装方式会在启动约 10 秒后自动检查一次，之后每天检查一次；更新窗口支持查看发行说明、跳过版本、下载安装，并可选择立即重启或下次启动时应用。

::: tip 更新后自动恢复服务
若更新退出前 ANI-RSS 服务正在运行，桌面端下次启动时会自动按原先实际生效的 JDK 与启动参数恢复服务。
:::

| 安装方式 | 更新方式 |
| --- | --- |
| macOS `.dmg` / Windows `.exe` / Windows 脚本 | 支持应用内自动检查与一键更新 |
| macOS Homebrew | 运行 `brew upgrade --cask wushuo894/tap/ani-rss-desktop` |
| Linux `install.sh` 或解压至可写目录 | 支持应用内更新 |
| Linux `.deb` / `.rpm` | 通过系统包管理器升级 |
| Linux AppImage | 暂不支持应用内更新，请手动下载新版 |
