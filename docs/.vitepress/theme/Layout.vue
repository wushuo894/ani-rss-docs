<!-- Layout.vue -->
<template>
  <Layout>
    <template #layout-bottom>
      <AuroraBackground />
      <SnowfallEffect />
      <el-backtop :right="width > 600 ? 100 : 20" :bottom="100" style="z-index: 20"/>
    </template>
    <template #doc-after>
      <div class="ani-star-banner">
        如果您觉得这个项目对您有帮助，欢迎在
        <a href="https://github.com/wushuo894/ani-rss" target="_blank" rel="noopener noreferrer">GitHub</a>
        上点个 Star 支持持续维护！
      </div>
      <div style="margin-top: 24px;width: 100%;">
        <Giscus
            :key="page.filePath"
            repo="wushuo894/ani-rss-docs"
            repo-id="R_kgDONKaoJw"
            category="Polls"
            category-id="DIC_kwDONKaoJ84Cn0w0"
            mapping="url"
            strict="0"
            reactions-enabled="0"
            emit-metadata="0"
            input-position="bottom"
            :theme="isDark ? 'noborder_dark' : 'light'"
            lang="zh-CN"
        />
      </div>
    </template>
  </Layout>
</template>

<script setup>
import Giscus from "@giscus/vue";
import DefaultTheme from "vitepress/theme";
import {onMounted, watch} from "vue";
import {inBrowser, useData} from "vitepress";
import {useWindowSize} from "@vueuse/core";
import AuroraBackground from "../../components/AuroraBackground.vue";
import SnowfallEffect from "../../components/SnowfallEffect.vue";

const {isDark, page} = useData();

const {Layout} = DefaultTheme;

watch(isDark, (dark) => {
  if (!inBrowser) return;

  changeBarColor(dark);

  const iframe = document
      .querySelector("giscus-widget")
      ?.shadowRoot?.querySelector("iframe");

  iframe?.contentWindow?.postMessage(
      {giscus: {setConfig: {theme: dark ? "noborder_dark" : "light"}}},
      "https://giscus.app"
  );
})

let {width} = useWindowSize()

let changeBarColor = (isDark) => {
  if (!inBrowser) return;

  const meta = document.getElementById('themeColorMeta');
  if (meta) {
    meta.content = isDark ? '#111318' : '#ffffff';
  }
}

onMounted(() => {
  changeBarColor(isDark.value)

  setTimeout(() => {
    let {title, description} = page.value
    if (title !== '404') {
      return
    }
    if (description !== 'Not Found') {
      return
    }
    location.href = '/'
  }, 3000)
})
</script>
