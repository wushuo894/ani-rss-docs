<!-- Layout.vue -->
<template>
  <Layout>
    <template #layout-bottom>
      <AuroraBackground/>
      <SnowfallEffect/>
      <Transition name="backtop-fade">
        <v-btn
            v-show="y > 260"
            class="ani-backtop"
            icon="mdi-arrow-up"
            size="small"
            variant="flat"
            aria-label="返回顶部"
            :style="{ right: `${width > 600 ? 40 : 20}px`, bottom: '40px' }"
            @click="scrollToTop"
        />
      </Transition>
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
            reactions-enabled="1"
            emit-metadata="0"
            input-position="bottom"
            :theme="giscusTheme"
            lang="zh-CN"
            loading="lazy"
        />
      </div>
    </template>
  </Layout>
</template>

<script setup>
import Giscus from "@giscus/vue";
import DefaultTheme from "vitepress/theme";
import {computed, nextTick, onBeforeUnmount, onMounted, watch} from "vue";
import {inBrowser, useData} from "vitepress";
import {useWindowScroll, useWindowSize} from "@vueuse/core";
import {useTheme} from "vuetify";
import AuroraBackground from "../../components/AuroraBackground.vue";
import SnowfallEffect from "../../components/SnowfallEffect.vue";

const {isDark, page} = useData();
const {Layout} = DefaultTheme;
const vuetifyTheme = useTheme();
const {width} = useWindowSize();
const {y} = useWindowScroll();

// 线上 HTTPS 环境加载与文档站风格统一的自定义 Giscus CSS，本地开发回退内置主题避免 iframe 跨域失败
const resolveGiscusTheme = (dark) => {
  if (inBrowser && window.location.protocol === 'https:') {
    const file = dark ? 'giscus-dark.css' : 'giscus-light.css';
    return `${window.location.origin}/${file}`;
  }
  return dark ? 'dark' : 'light';
};

const giscusTheme = computed(() => resolveGiscusTheme(isDark.value));

const syncVuetifyTheme = (dark) => {
  const target = dark ? 'aniDark' : 'aniLight';
  if (typeof vuetifyTheme.change === 'function') {
    vuetifyTheme.change(target);
  } else {
    vuetifyTheme.global.name.value = target;
  }
};

const changeBarColor = (dark) => {
  if (!inBrowser) return;

  const meta = document.getElementById('themeColorMeta');
  if (meta) {
    meta.content = dark ? '#111318' : '#ffffff';
  }
};

const scrollToTop = () => {
  if (!inBrowser) return;
  window.scrollTo({top: 0, behavior: 'smooth'});
};

syncVuetifyTheme(isDark.value);

watch(isDark, (dark) => {
  syncVuetifyTheme(dark);
  if (!inBrowser) return;

  changeBarColor(dark);

  const iframe = document
      .querySelector("giscus-widget")
      ?.shadowRoot?.querySelector("iframe");

  iframe?.contentWindow?.postMessage(
      {giscus: {setConfig: {theme: resolveGiscusTheme(dark)}}},
      "https://giscus.app"
  );
});

let sidebarEl = null;
const updateSidebarScrolled = () => {
  if (!sidebarEl) return;
  sidebarEl.classList.toggle('is-scrolled', sidebarEl.scrollTop > 2);
};
const bindSidebarScroll = () => {
  if (!inBrowser) return;
  const nextEl = document.querySelector('.VPSidebar');
  if (nextEl === sidebarEl) {
    updateSidebarScrolled();
    return;
  }
  sidebarEl?.removeEventListener('scroll', updateSidebarScrolled);
  sidebarEl = nextEl;
  if (sidebarEl) {
    sidebarEl.addEventListener('scroll', updateSidebarScrolled, {passive: true});
    updateSidebarScrolled();
  }
};

watch(() => page.value.filePath, () => {
  nextTick(bindSidebarScroll);
});

onMounted(() => {
  syncVuetifyTheme(isDark.value);
  changeBarColor(isDark.value);
  bindSidebarScroll();

  setTimeout(() => {
    let {title, description} = page.value;
    if (title !== '404') {
      return;
    }
    if (description !== 'Not Found') {
      return;
    }
    location.href = '/';
  }, 3000);
});

onBeforeUnmount(() => {
  sidebarEl?.removeEventListener('scroll', updateSidebarScrolled);
  sidebarEl = null;
});
</script>

<style scoped>
.ani-backtop {
  position: fixed !important;
  z-index: 20;
  border-radius: 50% !important;
  border: 1px solid var(--ani-border-strong) !important;
  background: var(--ani-surface) !important;
  color: var(--vp-c-text-1) !important;
  backdrop-filter: blur(14px) saturate(150%);
  -webkit-backdrop-filter: blur(14px) saturate(150%);
  box-shadow: var(--ani-shadow) !important;
}

.ani-backtop:hover {
  border-color: var(--vp-c-brand-1) !important;
  color: var(--vp-c-brand-1) !important;
}

.backtop-fade-enter-active,
.backtop-fade-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.backtop-fade-enter-from,
.backtop-fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
