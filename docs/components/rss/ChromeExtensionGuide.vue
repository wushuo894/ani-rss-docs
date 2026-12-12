<template>
  <div class="cx-wrap vp-raw">
    <!-- 顶部下载与前提条 -->
    <div class="cx-hero">
      <div class="cx-hero-copy">
        <div class="cx-pills">
          <span class="cx-pill">Chrome 127+</span>
          <span class="cx-pill">需 ANI-RSS API Key</span>
          <span class="cx-pill">仅本地存储配置</span>
        </div>
        <p>下载解压后以开发者模式加载即可使用，支持在 AniBT / Mikan / AnimeGarden 详情页一键添加订阅。</p>
      </div>
      <a
        href="https://github.com/wushuo894/ani-rss-chrome-ext/releases/latest"
        target="_blank"
        rel="noopener noreferrer"
        class="cx-dl-btn"
      >
        <v-icon icon="mdi-download" size="16" />
        <span>下载最新 ZIP</span>
      </a>
    </div>

    <!-- 3 步引导 Tab -->
    <div class="cx-card">
      <div class="cx-card-head">
        <div class="cx-head-copy">
          <h3>安装与使用</h3>
          <p>按顺序完成扩展加载、连接配置后即可在番剧详情页一键添加订阅。</p>
        </div>
        <div class="cx-tabs" role="tablist" aria-label="Chrome 扩展步骤">
          <button
            v-for="t in tabs"
            :key="t.key"
            type="button"
            role="tab"
            class="cx-tab"
            :class="{ 'is-active': activeTab === t.key }"
            :aria-selected="activeTab === t.key"
            @click="activeTab = t.key"
          >
            {{ t.label }}
          </button>
        </div>
      </div>

      <!-- 安装扩展 -->
      <div v-show="activeTab === 'install'" class="cx-pane">
        <ol class="cx-steps">
          <li>下载最新 <code>ani-rss-chrome-ext-v&lt;版本号&gt;.zip</code> 并解压到<strong>固定目录</strong>（安装后勿删除该目录）。</li>
          <li>
            在 Chrome 打开 <code>chrome://extensions</code>
            <button
              type="button"
              class="cx-mini-copy"
              :class="{ 'is-copied': copiedKey === 'ext-url' }"
              @click="copyText('chrome://extensions', 'ext-url')"
            >
              {{ copiedKey === 'ext-url' ? '已复制' : '复制' }}
            </button>
            ，开启右上角<strong>开发者模式</strong>。
          </li>
          <li>点击「加载已解压的扩展程序」选择解压目录，并将扩展固定到工具栏。</li>
          <li>更新扩展时覆盖解压新版本，在扩展页点击重新加载并刷新已打开的番剧页即可。</li>
        </ol>
      </div>

      <!-- 连接配置 -->
      <div v-show="activeTab === 'connect'" class="cx-pane">
        <div class="cx-kv-list">
          <div class="cx-kv-row">
            <span class="cx-kv-k">服务地址示例</span>
            <span class="cx-kv-v">
              本机 <code>http://127.0.0.1:7789/</code> · 局域网 <code>http://192.168.1.10:7789/</code> · 子路径 <code>https://example.com/ani-rss/</code>
            </span>
          </div>
          <div class="cx-kv-row">
            <span class="cx-kv-k">填写规范</span>
            <span class="cx-kv-v">必须包含 <code>http://</code> 或 <code>https://</code>；<strong>不要</strong>在末尾加 <code>/api</code>，不要带账密、查询参数或 <code>#</code>。</span>
          </div>
          <div class="cx-kv-row">
            <span class="cx-kv-k">API Key 获取</span>
            <span class="cx-kv-v">在 ANI-RSS「设置 → 安全 / 登录 → API Key」中复制；填写后点击「测试连接」并授权主机访问权限。</span>
          </div>
        </div>
        <div class="cx-warn">
          <strong>妥善保管 API Key：</strong>配置仅保存在本机扩展存储中，不会同步至浏览器账号，请勿在截图或公开配置中泄露。
        </div>
      </div>

      <!-- 添加订阅 -->
      <div v-show="activeTab === 'use'" class="cx-pane">
        <ol class="cx-steps">
          <li>打开支持站点的番剧详情页，点击右下角「订阅到 ANI-RSS」或工具栏扩展图标。</li>
          <li>选择单个字幕组的 RSS（未自动识别时可点击「加载字幕组」或手动粘贴），点击「解析 RSS」。</li>
          <li>核对标题、季、集数偏移与匹配/排除规则，可选点击「预览」确认下载目录与重命名结果。</li>
          <li>点击「添加订阅」正式写入（仅在点击提交时写入，重复提交同一草稿会被阻止；重复订阅默认不覆盖，见 <a href="/add-rss#duplicate-subscriptions">重复订阅处理</a>）。</li>
        </ol>
      </div>
    </div>

    <!-- 支持站点与限制 -->
    <div class="cx-grid">
      <div class="cx-card">
        <h3 class="cx-sub-title">支持的站点</h3>
        <div class="cx-kv-list">
          <div class="cx-kv-row">
            <span class="cx-kv-k">AniBT</span>
            <span class="cx-kv-v"><code>anibt.net</code> · <code>/anime/&lt;Bangumi ID&gt;</code></span>
          </div>
          <div class="cx-kv-row">
            <span class="cx-kv-k">Mikan</span>
            <span class="cx-kv-v"><code>mikanani.me</code> / <code>mikanime.tv</code> / <code>mikan.sakiko.de</code> · <code>/Home/Bangumi/&lt;ID&gt;</code></span>
          </div>
          <div class="cx-kv-row">
            <span class="cx-kv-k">AnimeGarden</span>
            <span class="cx-kv-v"><code>animes.garden</code> / <code>api.animes.garden</code> · <code>/subject/&lt;ID&gt;</code> 或单作品筛选页</span>
          </div>
        </div>
      </div>

      <div class="cx-card">
        <h3 class="cx-sub-title">RSS 限制（仅限单作品 + 单字幕组）</h3>
        <p class="cx-limit-desc">以下类型 RSS 无法用于扩展添加，请回到单个番剧与单个字幕组页面操作：</p>
        <div class="cx-limit-tags">
          <span>全部字幕组</span>
          <span>同时多字幕组</span>
          <span>全站 RSS</span>
          <span>用户合集</span>
          <span>多作品搜索 RSS</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'

const tabs = [
  {key: 'install', label: '1. 安装扩展'},
  {key: 'connect', label: '2. 连接 ANI-RSS'},
  {key: 'use', label: '3. 添加订阅'},
]

const activeTab = ref('install')
const copiedKey = ref('')
let timer = null

const copyText = async (text, key) => {
  try {
    await navigator.clipboard.writeText(text)
    copiedKey.value = key
    clearTimeout(timer)
    timer = setTimeout(() => {
      copiedKey.value = ''
    }, 1500)
  } catch {
    // 忽略剪贴板权限异常
  }
}
</script>

<style scoped>
.cx-wrap {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 1rem 0 1.4rem;
}

.cx-hero,
.cx-card {
  padding: var(--ani-doc-card-padding, 20px 22px);
  border-radius: var(--ani-doc-card-radius, 14px);
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.cx-hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.cx-hero-copy {
  flex: 1;
  min-width: 220px;
}

.cx-hero-copy p {
  margin: 0.45rem 0 0;
  font-size: 0.84rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.cx-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.cx-pill {
  font-size: 0.74rem;
  font-weight: 600;
  padding: 0.14rem 0.52rem;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.cx-dl-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  height: 36px;
  padding: 0 0.95rem;
  border-radius: 10px;
  background: var(--vp-c-brand-1);
  color: #fff;
  font-size: 0.84rem;
  font-weight: 650;
  text-decoration: none;
  white-space: nowrap;
  transition: opacity 0.16s ease;
}

.cx-dl-btn:hover {
  opacity: 0.9;
  color: #fff;
}

.cx-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.9rem;
  flex-wrap: wrap;
  margin-bottom: 0.85rem;
}

.cx-head-copy h3,
.cx-sub-title {
  margin: 0 0 0.25rem;
  font-size: 1rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.cx-sub-title {
  margin-bottom: 0.7rem;
}

.cx-head-copy p {
  margin: 0;
  font-size: 0.84rem;
  color: var(--vp-c-text-2);
}

.cx-tabs {
  display: inline-flex;
  gap: 0.25rem;
  padding: 0.22rem;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
}

.cx-tab {
  height: 30px;
  padding: 0 0.72rem;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.16s ease, color 0.16s ease;
}

.cx-tab:hover {
  color: var(--vp-c-text-1);
}

.cx-tab.is-active {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.cx-pane {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.cx-steps {
  margin: 0;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 0.85rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.cx-steps a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 500;
}

.cx-steps a:hover {
  text-decoration: underline;
}

.cx-mini-copy {
  height: 22px;
  padding: 0 0.5rem;
  margin-left: 0.35rem;
  border-radius: 5px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  color: var(--vp-c-text-2);
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
  vertical-align: middle;
}

.cx-mini-copy:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cx-mini-copy.is-copied {
  border-color: #22c55e;
  color: #16a34a;
}

.cx-kv-list {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  overflow: hidden;
}

.cx-kv-row {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr);
  gap: 0.65rem;
  padding: 0.58rem 0.8rem;
  font-size: 0.83rem;
  line-height: 1.5;
  border-bottom: 1px solid var(--ani-border);
}

.cx-kv-row:last-child {
  border-bottom: none;
}

.cx-kv-k {
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.cx-kv-v {
  color: var(--vp-c-text-2);
  word-break: break-word;
}

.cx-warn {
  padding: 0.65rem 0.85rem;
  border-radius: 10px;
  border: 1px solid rgba(245, 158, 11, 0.35);
  background: rgba(245, 158, 11, 0.08);
  font-size: 0.82rem;
  line-height: 1.5;
  color: var(--vp-c-text-1);
}

.cx-grid {
  display: grid;
  grid-template-columns: 1.35fr 0.95fr;
  gap: 0.9rem;
}

.cx-limit-desc {
  margin: 0 0 0.7rem;
  font-size: 0.82rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.cx-limit-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.cx-limit-tags span {
  font-size: 0.78rem;
  font-weight: 600;
  padding: 0.25rem 0.6rem;
  border-radius: 7px;
  border: 1px solid rgba(239, 68, 68, 0.25);
  background: rgba(239, 68, 68, 0.07);
  color: var(--vp-c-text-1);
}

.cx-wrap code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.82em;
  padding: 0.1rem 0.34rem;
  border-radius: 5px;
  background: var(--ani-inline-code-bg);
  color: var(--vp-c-text-1);
}

@media (max-width: 780px) {
  .cx-grid {
    grid-template-columns: 1fr;
  }

  .cx-kv-row {
    grid-template-columns: 1fr;
    gap: 0.2rem;
  }
}
</style>

<style>
.cx-wrap {
  --ani-border: rgba(15, 23, 42, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.68);
  --ani-surface-muted: rgba(15, 23, 42, 0.032);
  --ani-inline-code-bg: rgba(15, 23, 42, 0.065);
}

html.dark .cx-wrap {
  --ani-border: rgba(255, 255, 255, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.055);
  --ani-surface-muted: rgba(10, 12, 18, 0.36);
  --ani-inline-code-bg: rgba(255, 255, 255, 0.08);
}

html.dark .cx-wrap .cx-mini-copy.is-copied {
  color: #4ade80;
}
</style>
