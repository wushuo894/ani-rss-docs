<script setup>
import PluginDevGuide from '../components/plugin/PluginDevGuide.vue'
</script>

# 插件开发指南

ANI-RSS（`v4.0.0+`，JDK 25+）通过独立的 `JarClassLoader` 动态加载 `config/plugins/*.jar`，支持扩展下载器、通知渠道与第三方 WebUI。

<PluginDevGuide />
