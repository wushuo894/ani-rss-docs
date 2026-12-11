<script setup>
import DownloadGuide from '../../components/download/DownloadGuide.vue'
</script>

# 下载设置

配置下载器连接、媒体保存路径模板、自动删种与优先保留规则。

<DownloadGuide />

::: details 展开查看 qBittorrent WebUI 接入步骤截图
1. 在 qBittorrent 设置中开启 WebUI 并生成 `qbt_` 开头的 API 密钥：

![qBittorrent设置](/image/qBittorrent_settings.webp)

2. 浏览器访问对应 WebUI 地址确认可正常登录：

![qBittorrent页面](/image/qBittorrent_WebUI.webp)

3. 在 ANI-RSS「下载设置」中填入地址与 API 密钥，点击「测试」提示登录成功即可：

![qBittorrent测试](/image/qBittorrent_test.webp)
:::
