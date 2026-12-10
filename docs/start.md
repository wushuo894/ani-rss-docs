<script setup>
import QuickStartGuide from './components/start/QuickStartGuide.vue'
</script>

# 快速开始

按下方 4 个步骤，几分钟即可跑通第一次全自动追番：部署启动 → 接入下载器 → 添加首部订阅 → 验证自动下载。

<QuickStartGuide />

## 常见问题速查

::: details 展开排查高频上手问题
- **下载器测试失败**：检查 qBittorrent 是否开启 WebUI、网络是否可达，以及是否填写了 `qbt_` 开头的 API 密钥。
- **RSS 无法解析或超时**：检查链接是否有效、网络能否访问源站；需要代理时前往 [代理设置](/config/proxy) 配置。
- **预览能看到资源，但未推送下载**：确认已点击 **保存**、RSS 开关与订阅均已启用，并检查「只下载最新集」与排除规则。
- **下载器有任务但无法下载**：在 qBittorrent 中查看任务报错、目录写入权限以及种子健康度。
- **集数识别或命名不准确**：检查订阅的季、集数偏移、[自定义集数规则](/custom-episode) 与 [重命名模板](/config/basic/rename)。
- **下载成功，但跳过或重命名异常**：核对 ANI-RSS 与下载器是否以相同路径挂载媒体目录，且均具备读写权限。

更多排查方案请参阅 [常见问题](/faq)。
:::
