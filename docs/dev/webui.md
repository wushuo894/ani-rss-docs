<script setup>
import WebuiManifestBuilder from '../components/webui/WebuiManifestBuilder.vue'
import WebuiApiReference from '../components/webui/WebuiApiReference.vue'
</script>

# 第三方 WebUI 制作标准与指南

第三方 WebUI 是由 ANI-RSS 托管的纯静态前端（Vue / React / 原生 JS 均可），通过现有 `/api/*` 接口实现业务功能，最终交付可直接运行的 ZIP 构建产物。安装入口见[页面设置 → WebUI](/config/basic/page#webui)。

## 核心要求

1. **开箱即用**：ZIP 根目录包含 `index.html`、`webui.json` 与全部静态资源，无需额外 Node.js 服务。
2. **推荐 Hash 路由**：后端不提供 SPA `index.html` 回退，单页应用请使用 hash 路由（如 `/#/settings`）。
3. **完善状态处理**：处理登录、Token 失效（`403`）、请求异常与加载态，同时检查 HTTP 状态与 JSON `code === 200`。
4. **保留维护入口**：提供上传替换与恢复默认界面入口；支持在线更新时由用户手动确认安装。
5. **标明兼容版本**：后端不会自动检查版本兼容性，请在 README / Release 中注明测试过的 ANI-RSS 版本。

## 包结构与 `webui.json`

<WebuiManifestBuilder />

## 路由、开发代理与打包

- **静态加载**：上传后解压至配置目录的 `webui/`，后端优先匹配该目录再回退到内置前端，无需 `/webui/` URL 前缀。
- **缓存与子路径**：JS / CSS 默认缓存一天，构建请启用文件名内容 hash；反向代理子路径部署时，配合 `base: './'` 并使用相对接口路径（如 `api/webui/upload`）。

::: code-group

```js [vite.config.js]
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  server: {
    port: 37789,
    proxy: {
      '/api': { target: 'http://127.0.0.1:7789', changeOrigin: true }
    }
  }
})
```

```bash [构建与打包]
# 将 webui.json 放在 public/webui.json 后构建
npm run build
cd dist && zip -r ../my-webui.zip .
unzip -l ../my-webui.zip   # 确认 index.html 与 webui.json 在根目录
```

:::

## `/api/webui/*` 接口与调用

<WebuiApiReference />

## 常用业务接口

| 功能 | 接口与要点 |
| --- | --- |
| 连通性检查 | `GET /api/ping`（无需登录，不可用于判断登录态） |
| 订阅列表 | `POST /api/listAni`（返回 `releaseDateList`、`weekList`、`total`） |
| 新增 / 编辑订阅 | `POST /api/rssToAni` → `/api/previewAni` → `/api/addAni`；编辑用 `/api/setAni` 提交完整对象 |
| 读取 / 保存设置 | `POST /api/config`、`/api/setConfig`（先读后改，保留未知字段，避免默认对象覆盖） |
| 自定义样式脚本 | `GET /api/custom.css`、`GET /api/custom.js`（返回纯静态文本） |

需要完整字段定义时，可设置环境变量 `SWAGGER_ENABLED=true` 后访问 `/swagger-ui/index.html`，或参考后端 `ani.rss.controller` 与官方 `ani-rss-ui/src/js/api.js`。

## 发布规范与验收

1. **GitHub Release 发布**：更新 `webui.json` 中的 `version` → 打包完整 ZIP → 创建 Release（tag 如 `v1.2.4`）→ 上传与 `filename` **完全同名** 的 ZIP 附件（确保 GitHub API 返回附件 `digest: sha256:...`）。
2. **网络在后端**：GitHub 查询与下载均由 ANI-RSS 后端发起（自动使用后端配置的 GitHub Token），请实测从上一版本在线升级到新版本。

::: details 发布前验收清单
- 全新登录、错误密码、Token 失效、API Key 调用均正常。
- ZIP 安装后入口、静态资源、hash 子页面刷新、窄屏与反代子路径均正常。
- 读取并保存已有订阅与设置，未展示字段未被覆盖丢失。
- 实测上传失败、检查更新异常、无新版本、有新版本及缺少附件时的提示。
- 实测在线更新后的缓存刷新，以及页面损坏时通过命令行 `/api/webui/delete` 或移除 `webui/` 目录恢复默认界面。
:::
