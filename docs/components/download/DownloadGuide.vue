<template>
  <div class="dl-wrap vp-raw">
    <!-- 下载工具能力对比 -->
    <div id="下载工具" class="dl-card">
      <div class="dl-card-head">
        <div class="dl-head-copy">
          <h3>下载工具支持对比</h3>
          <p>强烈推荐使用 <strong>qBittorrent</strong>（完整支持全部功能）；OpenList 已移至 <a href="/config/notification#openlist-upload">通知设置 → 上传</a>，更多下载器（如 Gopeed）可通过 <a href="/config/plugin">插件设置</a> 扩展。</p>
        </div>
        <a href="/config/download/qbittorrent" class="dl-sub-link">qBittorrent 进阶设置 →</a>
      </div>

      <div class="dl-client-grid">
        <div
          v-for="c in clients"
          :key="c.name"
          class="dl-client-card"
          :class="{ 'is-rec': c.recommended }"
        >
          <div class="dl-client-top">
            <div class="dl-client-brand">
              <img :src="c.logo" :alt="c.name" class="dl-client-logo" />
              <div>
                <strong>{{ c.name }}</strong>
                <span class="dl-client-ver">测试版 {{ c.ver }}</span>
              </div>
            </div>
            <span v-if="c.recommended" class="dl-rec-badge">强烈推荐</span>
          </div>
          <div class="dl-cap-list">
            <span
              v-for="cap in c.caps"
              :key="cap.label"
              class="dl-cap-chip"
              :class="cap.ok ? 'is-ok' : 'is-no'"
            >
              {{ cap.ok ? '✓' : '×' }} {{ cap.label }}
            </span>
          </div>
        </div>
      </div>

      <div class="dl-warn">
        <strong>Docker 挂载必须一致：</strong>ANI-RSS 与下载器需以相同容器内路径挂载同一宿主机媒体目录；若工具不支持「下载时重命名」，Emby 可能会提前生成旧名元数据并漏发 Webhook（推荐使用 <a href="https://github.com/wushuo894/EmbyPinyin" target="_blank" rel="noopener noreferrer">EmbyPinyin</a> 索引中文首字母）。
      </div>
    </div>

    <!-- 保存位置与模板变量 -->
    <div id="save-path" class="dl-card">
      <div class="dl-card-head">
        <div class="dl-head-copy">
          <h3>保存位置与路径变量</h3>
          <p>macOS / Windows 默认使用用户 <code>Downloads/番剧</code> 目录，Linux / Docker 默认 <code>/Media/番剧</code>；点击变量即可复制。</p>
        </div>
      </div>

      <div class="dl-tpl-grid">
        <div class="dl-tpl-card">
          <div class="dl-tpl-head">
            <span>番剧默认保存位置</span>
            <button
              type="button"
              class="dl-copy-btn"
              :class="{ 'is-copied': copiedKey === 'tv-path' }"
              @click="copyText('/Media/番剧/${title}/Season ${season}', 'tv-path')"
            >
              {{ copiedKey === 'tv-path' ? '已复制' : '复制' }}
            </button>
          </div>
          <code class="dl-tpl-code">/Media/番剧/${title}/Season ${season}</code>
        </div>
        <div class="dl-tpl-card">
          <div class="dl-tpl-head">
            <span>剧场版默认保存位置</span>
            <button
              type="button"
              class="dl-copy-btn"
              :class="{ 'is-copied': copiedKey === 'ova-path' }"
              @click="copyText('/Media/剧场版/${title}', 'ova-path')"
            >
              {{ copiedKey === 'ova-path' ? '已复制' : '复制' }}
            </button>
          </div>
          <code class="dl-tpl-code">/Media/剧场版/${title}</code>
        </div>
      </div>

      <div class="dl-var-grid">
        <button
          v-for="v in pathVars"
          :key="v.tpl"
          type="button"
          class="dl-var-item"
          :class="{ 'is-copied': copiedKey === v.tpl }"
          :title="`点击复制 ${v.tpl}`"
          @click="copyText(v.tpl, v.tpl)"
        >
          <div class="dl-var-top">
            <code>{{ v.tpl }}</code>
            <span>{{ v.label }}</span>
          </div>
          <div class="dl-var-ex">{{ v.example }}</div>
        </button>
      </div>
    </div>

    <!-- 下载行为与策略 -->
    <div class="dl-card">
      <div class="dl-card-head">
        <div class="dl-head-copy">
          <h3>下载策略与任务管理</h3>
          <p>控制自动删种、并发限制、延迟下载以及同种子多版本优先保留规则。</p>
        </div>
      </div>

      <div class="dl-kv-list">
        <div id="auto-delete" class="dl-kv-row">
          <span class="dl-kv-k">自动删除</span>
          <span class="dl-kv-v">自动删除已完成任务（不删本地文件）；配合 <a href="/config/basic/rss#back-rss">备用 RSS</a> 可在主源更新后自动洗版。建议开启「等待做种完毕」（避免被 <a href="https://github.com/PBH-BTN/PeerBanHelper" target="_blank" rel="noopener noreferrer">PeerBanHelper</a> 误判吸血）；也可勾选「仅在主 RSS 更新后删除备用 RSS」。</span>
        </div>
        <div class="dl-kv-row">
          <span class="dl-kv-k">并发 / 重试 / 延迟</span>
          <span class="dl-kv-v"><strong>同时下载限制</strong>建议设为 <code>3–5</code>（<code>0</code> 为不限制）防止 qBittorrent 卡死；<strong>失败重试次数</strong>控制推送异常重试；<strong>延迟下载</strong>常用于网盘同步（约 30 分钟后更易秒传）。</span>
        </div>
        <div id="priority-keywords" class="dl-kv-row">
          <span class="dl-kv-k">优先保留（qB）</span>
          <span class="dl-kv-v">仅支持 qBittorrent，用于处理单种子含多版本（如简/繁）时去重。关键词按从左到右优先级、<strong>区分大小写</strong>包含匹配（非正则），重命名后目标路径冲突的低优先文件将设为不下载；支持订阅级单独覆写。</span>
        </div>
        <div class="dl-kv-row">
          <span class="dl-kv-k">自定义标签</span>
          <span class="dl-kv-v">为新任务附加全局或订阅级标签便于下载器筛选（支持度取决于下载器）。</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'
import qbLogo from '../../image/Qbittorrent.webp'
import trLogo from '../../image/Transmission.webp'
import aria2Logo from '../../image/Aria2.webp'

const clients = [
  {
    name: 'qBittorrent',
    ver: '5.2.3',
    logo: qbLogo,
    recommended: true,
    caps: [
      {label: '自动下载', ok: true},
      {label: '下载时重命名', ok: true},
      {label: '复杂结构重命名', ok: true},
      {label: '做种改路径', ok: true},
      {label: '完成通知/上传/刮削', ok: true},
    ],
  },
  {
    name: 'Transmission',
    ver: '4.1.3',
    logo: trLogo,
    recommended: false,
    caps: [
      {label: '自动下载', ok: true},
      {label: '下载时重命名', ok: true},
      {label: '复杂结构重命名', ok: false},
      {label: '做种改路径', ok: true},
      {label: '完成通知/上传/刮削', ok: true},
    ],
  },
  {
    name: 'Aria2',
    ver: '1.37.0',
    logo: aria2Logo,
    recommended: false,
    caps: [
      {label: '自动下载', ok: true},
      {label: '下载后重命名', ok: true},
      {label: '下载时重命名', ok: false},
      {label: '做种改路径', ok: false},
      {label: '完成通知/上传/刮削', ok: false},
    ],
  },
]

const pathVars = [
  {tpl: '${title}', label: '标题', example: 'Re：从零开始的异世界生活'},
  {tpl: '${season}', label: '季', example: '1'},
  {tpl: '${seasonFormat}', label: '季（补零）', example: '01'},
  {tpl: '${letter}', label: '拼音首字母', example: '0、#、A…Z'},
  {tpl: '${year}', label: '年份', example: '2025'},
  {tpl: '${tmdbYear}', label: 'TMDB 年份', example: '2025'},
  {tpl: '${month}', label: '月份', example: '1…12'},
  {tpl: '${monthFormat}', label: '月份（补零）', example: '01…12'},
  {tpl: '${quarter}', label: '季度', example: '1、4、7、10'},
  {tpl: '${quarterFormat}', label: '季度（补零）', example: '01、04、07、10'},
  {tpl: '${quarterName}', label: '季节名', example: '冬、春、夏、秋'},
  {tpl: '${subgroup}', label: '字幕组', example: 'ANi'},
  {tpl: '${tmdbid}', label: 'TMDB ID', example: '65942'},
  {tpl: '${themoviedbName}', label: 'TMDB 标题', example: 'Re：从零开始的异世界生活'},
  {tpl: '${bgmId}', label: 'BGM ID', example: '140001'},
  {tpl: '${jpTitle}', label: 'BGM 日文标题', example: 'Re:ゼロから始める異世界生活'},
]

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
.dl-wrap {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 1rem 0 1.4rem;
}

.dl-card {
  padding: var(--ani-doc-card-padding, 20px 22px);
  border-radius: var(--ani-doc-card-radius, 14px);
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.dl-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.9rem;
  flex-wrap: wrap;
  margin-bottom: 0.9rem;
}

.dl-head-copy h3 {
  margin: 0 0 0.25rem;
  font-size: 1rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.dl-head-copy p {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.dl-sub-link,
.dl-head-copy a,
.dl-warn a,
.dl-kv-v a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 600;
  font-size: 0.84rem;
}

.dl-sub-link:hover,
.dl-head-copy a:hover,
.dl-warn a:hover,
.dl-kv-v a:hover {
  text-decoration: underline;
}

.dl-client-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.75rem;
  margin-bottom: 0.85rem;
}

.dl-client-card {
  padding: 0.85rem 0.95rem;
  border-radius: 11px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.dl-client-card.is-rec {
  border-color: var(--vp-c-brand-1);
  background: var(--ani-active-bg);
}

.dl-client-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.dl-client-brand {
  display: flex;
  align-items: center;
  gap: 0.55rem;
}

.dl-client-logo {
  width: 30px;
  height: 30px;
  border-radius: 7px;
  object-fit: contain;
  margin: 0 !important;
}

.dl-client-brand strong {
  display: block;
  font-size: 0.88rem;
  color: var(--vp-c-text-1);
  line-height: 1.2;
}

.dl-client-ver {
  display: block;
  font-size: 0.72rem;
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
}

.dl-rec-badge {
  font-size: 0.7rem;
  font-weight: 700;
  padding: 0.12rem 0.45rem;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  white-space: nowrap;
}

.dl-cap-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.dl-cap-chip {
  font-size: 0.73rem;
  font-weight: 600;
  padding: 0.14rem 0.45rem;
  border-radius: 6px;
}

.dl-cap-chip.is-ok {
  background: rgba(34, 197, 94, 0.11);
  color: #16a34a;
}

.dl-cap-chip.is-no {
  background: rgba(148, 163, 184, 0.14);
  color: var(--vp-c-text-3);
}

.dl-warn {
  padding: 0.7rem 0.9rem;
  border-radius: 10px;
  border: 1px solid rgba(245, 158, 11, 0.35);
  background: rgba(245, 158, 11, 0.08);
  font-size: 0.82rem;
  line-height: 1.55;
  color: var(--vp-c-text-1);
}

.dl-tpl-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  margin-bottom: 0.85rem;
}

.dl-tpl-card {
  padding: 0.75rem 0.9rem;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-code-bg);
}

.dl-tpl-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.4rem;
  font-size: 0.78rem;
  font-weight: 650;
  color: var(--vp-c-text-2);
}

.dl-tpl-code {
  display: block;
  font-family: var(--vp-font-family-mono);
  font-size: 0.82rem;
  color: var(--vp-c-text-1);
  word-break: break-all;
}

.dl-copy-btn {
  height: 22px;
  padding: 0 0.52rem;
  border-radius: 6px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  color: var(--vp-c-text-2);
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
}

.dl-copy-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.dl-copy-btn.is-copied {
  border-color: #22c55e;
  color: #16a34a;
}

.dl-var-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.55rem;
}

.dl-var-item {
  text-align: left;
  padding: 0.55rem 0.68rem;
  border-radius: 9px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  cursor: pointer;
  transition: border-color 0.15s ease;
}

.dl-var-item:hover {
  border-color: var(--vp-c-brand-1);
}

.dl-var-item.is-copied {
  border-color: #22c55e;
}

.dl-var-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.35rem;
  margin-bottom: 0.2rem;
}

.dl-var-top code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dl-var-top span {
  font-size: 0.71rem;
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

.dl-var-ex {
  font-size: 0.72rem;
  color: var(--vp-c-text-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dl-kv-list {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  overflow: hidden;
}

.dl-kv-row {
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr);
  gap: 0.7rem;
  padding: 0.6rem 0.85rem;
  font-size: 0.83rem;
  line-height: 1.55;
  border-bottom: 1px solid var(--ani-border);
}

.dl-kv-row:last-child {
  border-bottom: none;
}

.dl-kv-k {
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.dl-kv-v {
  color: var(--vp-c-text-2);
}

.dl-wrap code:not(.dl-tpl-code):not(.dl-var-top code) {
  font-family: var(--vp-font-family-mono);
  font-size: 0.82em;
  padding: 0.1rem 0.34rem;
  border-radius: 5px;
  background: var(--ani-inline-code-bg);
  color: var(--vp-c-text-1);
}

@media (max-width: 860px) {
  .dl-client-grid {
    grid-template-columns: 1fr;
  }

  .dl-var-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .dl-tpl-grid,
  .dl-var-grid {
    grid-template-columns: 1fr;
  }

  .dl-kv-row {
    grid-template-columns: 1fr;
    gap: 0.2rem;
  }
}
</style>

<style>
.dl-wrap {
  --ani-border: rgba(15, 23, 42, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.68);
  --ani-surface-muted: rgba(15, 23, 42, 0.032);
  --ani-code-bg: rgba(15, 23, 42, 0.04);
  --ani-inline-code-bg: rgba(15, 23, 42, 0.065);
  --ani-active-bg: rgba(234, 108, 60, 0.08);
}

html.dark .dl-wrap {
  --ani-border: rgba(255, 255, 255, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.055);
  --ani-surface-muted: rgba(10, 12, 18, 0.36);
  --ani-code-bg: rgba(10, 12, 18, 0.48);
  --ani-inline-code-bg: rgba(255, 255, 255, 0.08);
  --ani-active-bg: rgba(242, 122, 77, 0.12);
}

html.dark .dl-wrap .dl-cap-chip.is-ok,
html.dark .dl-wrap .dl-copy-btn.is-copied {
  color: #4ade80;
}
</style>
