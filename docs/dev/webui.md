# 第三方 WebUI

::: warning 已迁移至插件体系（v4.0.0+）
自 `v4.0.0` 起，旧版第三方 WebUI 的 ZIP 上传接口（`/api/webui/*` 与 `webui.json`）已移除，统一改为通过 **WebUI 插件（`.jar`）** 安装与管理。

- **普通用户安装 / 卸载 / 恢复默认界面**：请查看 [插件设置](/config/plugin)
- **开发者制作与发布 WebUI 插件**：请查看 [插件开发指南 → 开发 WebUI 插件](/dev/plugin#webui-plugin)
:::

## 迁移要点

相比旧版 ZIP 包，新版 WebUI 插件仅需在打包方式上做两项调整：

1. 将原本位于 ZIP 根目录的静态资源（`index.html`、`assets/` 等）放入 JAR 内的 `META-INF/resources/` 目录。
2. 将原本的 `webui.json` 替换为位于 JAR 根目录的 `plugin.json`，并设置 `"type": "webui"` 与最低兼容版本 `minVersion`。

其余前端开发规范（Hash 路由、`base: './'`、`/api/*` 业务接口鉴权、反代子路径兼容）与此前完全一致，详见 [插件开发指南](/dev/plugin#webui-plugin)。
