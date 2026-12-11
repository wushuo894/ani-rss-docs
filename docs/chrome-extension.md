<script setup>
import ChromeExtensionGuide from './components/rss/ChromeExtensionGuide.vue'
</script>

# Chrome 订阅助手

[ANI-RSS Chrome 订阅助手](https://github.com/wushuo894/ani-rss-chrome-ext) 可在 AniBT、Mikan 与 AnimeGarden 的番剧详情页识别字幕组，一键将订阅添加到自己的 ANI-RSS。

<ChromeExtensionGuide />

## 常见问题

::: details 展开排查常见问题
- **页面没有订阅按钮**：确认当前域名与路径在支持列表中；安装或重载扩展后刷新已打开的番剧页，或直接点击工具栏图标手动粘贴 RSS。
- **点击按钮无法打开弹窗**：确认 Chrome 版本 ≥ 127，并将扩展固定到工具栏后重试。
- **未找到字幕组或 RSS**：检查 ANI-RSS 日志与网络连通性，也可手动粘贴单个作品 + 单个字幕组的 RSS。
- **认证失败 / 无权限**：核对服务地址与 `API Key`；使用反向代理时确保透传 `api-key` 请求头，并在扩展选项重新保存授权主机权限。
- **返回非 JSON / 超时**：确认地址不会跳转到登录页、子路径与 HTTPS 证书有效（扩展不自动跟随重定向）；写入超时后请先在 ANI-RSS 中确认是否已添加再决定是否重试。
:::
