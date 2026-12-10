<template>
  <div class="history-page vp-raw">
    <header class="history-header">
      <div>
        <h1 class="history-title">更新历史</h1>
        <p class="history-subtitle">仅展示最新 10 个发行版本，完整版本记录请前往 GitHub Releases 查看。</p>
      </div>
      <a
        href="https://github.com/wushuo894/ani-rss/releases"
        target="_blank"
        rel="noopener noreferrer"
        class="header-github-link"
      >
        GitHub Releases
        <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8">
          <path d="M6 14 14 6m0 0H7.5M14 6v6.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </a>
    </header>

    <!-- 加载骨架 -->
    <div v-if="loading" class="skeleton-list" aria-busy="true" aria-label="正在加载更新历史">
      <div v-for="n in 3" :key="n" class="skeleton-card">
        <div class="skeleton-line is-title"></div>
        <div class="skeleton-line is-meta"></div>
        <div class="skeleton-line"></div>
        <div class="skeleton-line is-short"></div>
      </div>
    </div>

    <!-- 错误状态 -->
    <div v-else-if="error" class="state-card">
      <p class="state-message">{{ error }}</p>
      <div class="state-actions">
        <button type="button" class="btn-retry" @click="loadReleases">重新加载</button>
        <a
          href="https://github.com/wushuo894/ani-rss/releases"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-more"
        >
          前往 GitHub 查看
        </a>
      </div>
    </div>

    <!-- 版本列表 -->
    <template v-else>
      <div class="release-list">
        <article
          v-for="(item, index) in releases"
          :key="item.id"
          class="release-card"
          :class="{'is-latest-card': index === 0}"
        >
          <div class="release-head">
            <div class="release-title-group">
              <a
                :href="item.html_url"
                target="_blank"
                rel="noopener noreferrer"
                class="release-version"
              >
                {{ item.name || item.tag_name }}
              </a>
              <span v-if="index === 0" class="release-badge is-latest">最新版本</span>
              <span v-if="item.prerelease" class="release-badge is-pre">测试版本</span>
            </div>
            <div class="release-meta">
              <time :datetime="item.created_at">{{ formatDate(item.created_at) }}</time>
              <template v-if="item.assets.length">
                <span class="meta-dot" aria-hidden="true">·</span>
                <span>共下载 {{ formatDownloads(item.assets) }} 次</span>
              </template>
            </div>
          </div>

          <div
            v-if="item.body"
            class="release-body markdown-body"
            v-html="md.render(item.body)"
          ></div>

          <details v-if="item.assets.length" class="release-assets" :open="index === 0">
            <summary class="assets-summary">
              <span>附件下载</span>
              <span class="assets-count-pill">{{ item.assets.length }} 个文件</span>
            </summary>
            <div class="assets-list">
              <a
                v-for="asset in item.assets"
                :key="asset.id || asset.name"
                :href="asset.browser_download_url"
                target="_blank"
                rel="noopener noreferrer"
                class="asset-row"
              >
                <div class="asset-main">
                  <span class="asset-icon">
                    <v-icon :icon="assetIcon(asset.name)" size="18" />
                  </span>
                  <span class="asset-name">{{ asset.name }}</span>
                </div>
                <div class="asset-meta">
                  <span class="asset-size">{{ formatSize(asset.size) }}</span>
                  <span class="asset-downloads" title="下载次数">
                    <v-icon icon="mdi-download-outline" size="14" />
                    {{ asset.download_count.toLocaleString() }}
                  </span>
                  <span class="asset-dl-btn">
                    <v-icon icon="mdi-arrow-down-bold-circle-outline" size="16" />
                    下载
                  </span>
                </div>
              </a>
            </div>
          </details>
        </article>
      </div>

      <!-- 底部查看更多 -->
      <div class="more-footer">
        <p class="more-hint">仅展示最近的 10 个版本</p>
        <a
          href="https://github.com/wushuo894/ani-rss/releases"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-more"
        >
          去 GitHub 查看更多版本
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 10h12m-5-5 5 5-5 5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      </div>
    </template>
  </div>
</template>

<script setup>
import {onMounted, ref} from 'vue';
import markdownit from 'markdown-it';
import MarkdownItGitHubAlerts from 'markdown-it-github-alerts';
import 'markdown-it-github-alerts/styles/github-colors-light.css';
import 'markdown-it-github-alerts/styles/github-colors-dark-media.css';
import 'markdown-it-github-alerts/styles/github-base.css';

const releases = ref([]);
const loading = ref(true);
const error = ref('');

const md = markdownit({
  html: true,
  linkify: true,
});

md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const token = tokens[idx];
  token.attrSet('target', '_blank');
  token.attrSet('rel', 'noopener noreferrer');
  return self.renderToken(tokens, idx, options);
};

md.use(MarkdownItGitHubAlerts);

const formatDate = (dateString) => {
  const date = new Date(dateString);
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}/${pad(date.getMonth() + 1)}/${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

const formatSize = (bytes) => {
  if (!Number.isFinite(bytes) || bytes < 0) return '-';
  if (bytes >= 1024 * 1024) {
    return `${(bytes / 1024 / 1024).toFixed(2)} MiB`;
  }
  return `${(bytes / 1024).toFixed(1)} KiB`;
};

const formatDownloads = (assets) => {
  const total = assets.reduce((sum, it) => sum + (it.download_count || 0), 0);
  return total.toLocaleString();
};

const assetIcon = (name = '') => {
  const lower = name.toLowerCase();
  if (lower.endsWith('.jar')) return 'mdi-language-java';
  if (lower.endsWith('.dmg') || lower.endsWith('.pkg')) return 'mdi-apple';
  if (lower.endsWith('.exe') || lower.endsWith('.msi')) return 'mdi-microsoft-windows';
  if (lower.endsWith('.deb') || lower.endsWith('.rpm') || lower.endsWith('.appimage')) return 'mdi-linux';
  if (lower.endsWith('.zip') || lower.endsWith('.tar.gz') || lower.endsWith('.7z')) return 'mdi-folder-zip-outline';
  return 'mdi-package-variant-closed';
};

const loadReleases = async () => {
  loading.value = true;
  error.value = '';
  try {
    const res = await fetch('https://api.github.com/repos/wushuo894/ani-rss/releases?per_page=10&page=1');
    const data = await res.json();
    if (!res.ok || !Array.isArray(data)) {
      error.value = data?.message || '加载更新历史失败，可能触发了 GitHub API 频率限制。';
      return;
    }
    releases.value = data.slice(0, 10).map((item) => ({
      ...item,
      assets: (item.assets || []).filter(
        (asset) => !asset.name.endsWith('.md5') && !asset.name.endsWith('.json')
      ),
    }));
  } catch {
    error.value = '网络异常，未能从 GitHub 加载更新历史。';
  } finally {
    loading.value = false;
  }
};

onMounted(loadReleases);
</script>

<style scoped>
.history-page {
  min-width: 0;
  max-width: 100%;
}

.history-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.75rem 1rem;
  padding-bottom: 1.25rem;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid var(--ani-border);
}

.history-title {
  margin: 0;
  font-size: 1.85rem;
  font-weight: 750;
  letter-spacing: -0.025em;
  line-height: 1.25;
  color: var(--vp-c-text-1);
}

.history-subtitle {
  margin: 0.45rem 0 0;
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.header-github-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.42rem 0.8rem;
  border: 1px solid var(--ani-border-strong);
  border-radius: 8px;
  background: var(--ani-surface);
  color: var(--vp-c-text-1);
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  transition: border-color 0.16s ease, color 0.16s ease;
}

.header-github-link:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

/* 加载骨架 */
.skeleton-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.skeleton-card {
  padding: 1.35rem 1.45rem;
  border: 1px solid var(--ani-border);
  border-radius: 14px;
  background: var(--ani-surface);
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.skeleton-line {
  height: 14px;
  border-radius: 6px;
  background: var(--ani-surface-subtle);
  animation: pulse 1.4s ease-in-out infinite;
}

.skeleton-line.is-title {
  width: 34%;
  height: 22px;
}

.skeleton-line.is-meta {
  width: 24%;
  height: 12px;
}

.skeleton-line.is-short {
  width: 68%;
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.55;
  }
  50% {
    opacity: 1;
  }
}

/* 错误状态 */
.state-card {
  padding: 2rem 1.25rem;
  border: 1px solid var(--ani-border);
  border-radius: 14px;
  background: var(--ani-surface);
  text-align: center;
}

.state-message {
  margin: 0;
  font-size: 0.92rem;
  color: var(--vp-c-text-2);
}

.state-actions {
  margin-top: 1.1rem;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.65rem;
}

.btn-retry {
  height: 38px;
  padding: 0 1rem;
  border: 1px solid var(--ani-border-strong);
  border-radius: 9px;
  background: var(--ani-surface-subtle);
  color: var(--vp-c-text-1);
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.16s ease;
}

.btn-retry:hover {
  border-color: var(--vp-c-brand-1);
}

/* 版本卡片 */
.release-list {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.release-card {
  min-width: 0;
  padding: 1.3rem 1.45rem;
  border: 1px solid var(--ani-border);
  border-radius: 14px;
  background: var(--ani-surface);
  transition: border-color 0.16s ease;
}

.release-card.is-latest-card {
  border-color: color-mix(in srgb, var(--vp-c-brand-1) 34%, var(--ani-border));
}

.release-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid var(--ani-border);
}

.release-title-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.release-version {
  font-size: 1.2rem;
  font-weight: 750;
  letter-spacing: -0.015em;
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.release-version:hover {
  color: var(--vp-c-brand-1);
}

.release-badge {
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
}

.release-badge.is-latest {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.release-badge.is-pre {
  color: #d97706;
  background: rgba(217, 119, 6, 0.13);
}

.release-meta {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
}

.meta-dot {
  opacity: 0.5;
}

.release-body {
  margin-top: 0.95rem;
  font-size: 0.91rem;
  line-height: 1.72;
  color: var(--vp-c-text-1);
  overflow-wrap: anywhere;
}

.release-body :deep(h1),
.release-body :deep(h2),
.release-body :deep(h3),
.release-body :deep(h4) {
  margin: 0.95rem 0 0.45rem;
  font-size: 0.98rem;
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.release-body :deep(p) {
  margin: 0.45rem 0;
}

.release-body :deep(ul),
.release-body :deep(ol) {
  margin: 0.45rem 0;
  padding-left: 1.25rem;
}

.release-body :deep(li + li) {
  margin-top: 0.25rem;
}

.release-body :deep(a) {
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.release-body :deep(a:hover) {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.release-body :deep(code) {
  padding: 0.14em 0.38em;
  border-radius: 5px;
  background: var(--ani-surface-subtle);
  border: 1px solid var(--ani-border);
  font-family: var(--vp-font-family-mono);
  font-size: 0.84em;
}

.release-body :deep(pre) {
  margin: 0.7rem 0;
  padding: 0.75rem 0.9rem;
  border-radius: 9px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-subtle);
  overflow-x: auto;
}

.release-body :deep(pre code) {
  padding: 0;
  border: none;
  background: transparent;
}

/* Assets 折叠面板 */
.release-assets {
  margin-top: 1rem;
  border: 1px solid var(--ani-border);
  border-radius: 12px;
  background: var(--ani-surface-subtle);
  overflow: hidden;
}

.assets-summary {
  cursor: pointer;
  list-style: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 0.95rem;
  font-size: 0.84rem;
  font-weight: 640;
  color: var(--vp-c-text-1);
  user-select: none;
  transition: background-color 0.15s ease;
}

.assets-summary:hover {
  background: rgba(15, 23, 42, 0.03);
}

.assets-summary::-webkit-details-marker {
  display: none;
}

.assets-summary::before {
  content: '▸';
  color: var(--vp-c-brand-1);
  font-size: 0.9rem;
  transition: transform 0.16s ease;
}

.release-assets[open] .assets-summary::before {
  transform: rotate(90deg);
}

.assets-count-pill {
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
  background: var(--ani-surface);
  border: 1px solid var(--ani-border);
}

.assets-list {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--ani-border);
}

.asset-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem 1rem;
  padding: 0.72rem 0.95rem;
  text-decoration: none !important;
  color: inherit;
  border-bottom: 1px solid var(--ani-border);
  transition: background-color 0.15s ease;
}

.asset-row:last-child {
  border-bottom: none;
}

.asset-row:hover {
  background: rgba(15, 23, 42, 0.03);
}

.asset-main {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-width: 0;
  flex: 1 1 200px;
}

.asset-icon {
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border: 1px solid rgba(217, 78, 42, 0.22);
}

.asset-name {
  font-family: var(--vp-font-family-mono);
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  word-break: break-all;
  transition: color 0.15s ease;
}

.asset-row:hover .asset-name {
  color: var(--vp-c-brand-1);
}

.asset-meta {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: none;
  font-size: 0.78rem;
  font-variant-numeric: tabular-nums;
  color: var(--vp-c-text-2);
}

.asset-size {
  font-family: var(--vp-font-family-mono);
  font-size: 0.76rem;
}

.asset-downloads {
  display: inline-flex;
  align-items: center;
  gap: 0.22rem;
  min-width: 44px;
  justify-content: flex-end;
}

.asset-dl-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.22rem 0.62rem;
  border-radius: 7px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border: 1px solid rgba(217, 78, 42, 0.22);
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.asset-row:hover .asset-dl-btn {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #ffffff;
}

/* 底部去 GitHub 查看更多 */
.more-footer {
  margin-top: 1.75rem;
  padding: 1.45rem 1.25rem;
  border: 1px solid var(--ani-border);
  border-radius: 14px;
  background: var(--ani-surface);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  text-align: center;
}

.more-hint {
  margin: 0;
  font-size: 0.86rem;
  color: var(--vp-c-text-2);
}

.btn-more {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  height: 38px;
  padding: 0 1.15rem;
  border-radius: 9px;
  background: var(--vp-c-brand-1);
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.16s ease, transform 0.16s ease;
}

.btn-more:hover {
  background: var(--vp-c-brand-2);
  color: #ffffff;
  transform: translateY(-1px);
}

@media (max-width: 640px) {
  .history-title {
    font-size: 1.55rem;
  }

  .release-card {
    padding: 1rem;
  }

  .release-version {
    font-size: 1.08rem;
  }

  .more-footer {
    padding: 1.2rem 1rem;
  }

  .asset-meta {
    width: 100%;
    justify-content: space-between;
  }
}
</style>

<style>
html.dark .history-page .release-card,
html.dark .history-page .more-footer,
html.dark .history-page .state-card,
html.dark .history-page .skeleton-card {
  background: rgba(255, 255, 255, 0.045);
  border-color: rgba(255, 255, 255, 0.1);
}

html.dark .history-page .release-assets {
  background: rgba(10, 12, 18, 0.42);
  border-color: rgba(255, 255, 255, 0.09);
}

html.dark .history-page .assets-summary:hover,
html.dark .history-page .asset-row:hover {
  background: rgba(255, 255, 255, 0.035);
}
</style>
