<template>
  <div class="tpl-wrap vp-raw">
    <!-- 交互式模板预览 -->
    <div class="tpl-playground">
      <div class="tpl-bar">
        <div class="tpl-presets" role="tablist" aria-label="模板预设">
          <button
            v-for="preset in presets"
            :key="preset.key"
            type="button"
            class="tpl-preset-btn"
            :class="{ 'is-active': activePreset === preset.key }"
            @click="applyPreset(preset)"
          >
            {{ preset.label }}
          </button>
        </div>
        <div class="tpl-bar-right">
          <label class="tpl-event-select">
            <span>示例事件</span>
            <select v-model="selectedEventKey">
              <option v-for="ev in sampleEvents" :key="ev.key" :value="ev.key">
                {{ ev.emoji }} {{ ev.action }}
              </option>
            </select>
          </label>
          <button
            type="button"
            class="tpl-copy-btn"
            :class="{ 'is-copied': copiedKey === '__template__' }"
            @click="copyText(templateText, '__template__')"
          >
            {{ copiedKey === '__template__' ? '已复制模板' : '复制模板' }}
          </button>
        </div>
      </div>

      <div class="tpl-split">
        <div class="tpl-pane">
          <div class="tpl-pane-head">
            <span>全局模板</span>
            <span class="tpl-pane-hint">可编辑</span>
          </div>
          <textarea
            ref="textareaRef"
            v-model="templateText"
            class="tpl-editor"
            rows="9"
            spellcheck="false"
            aria-label="全局通知模板编辑器"
            @input="activePreset = 'custom'"
          />
        </div>
        <div class="tpl-pane">
          <div class="tpl-pane-head">
            <span>实时渲染预览</span>
            <span class="tpl-pane-hint">葬送的芙莉莲</span>
          </div>
          <pre class="tpl-preview">{{ renderedPreview }}</pre>
        </div>
      </div>
    </div>

    <!-- 可搜索变量参考 -->
    <div id="template-variables" class="tpl-vars-section">
      <div class="tpl-vars-head">
        <h3>模板变量参考</h3>
        <div class="tpl-vars-controls">
          <div class="tpl-cat-pills" role="tablist" aria-label="变量分类">
            <button
              v-for="cat in categories"
              :key="cat.key"
              type="button"
              class="tpl-cat-btn"
              :class="{ 'is-active': activeCategory === cat.key }"
              @click="activeCategory = cat.key"
            >
              {{ cat.label }}
            </button>
          </div>
          <input
            v-model="searchQuery"
            type="search"
            class="tpl-search"
            placeholder="搜索变量名或说明…"
            aria-label="搜索模板变量"
          />
        </div>
      </div>

      <div v-if="filteredVariables.length" class="tpl-var-grid">
        <div v-for="item in filteredVariables" :key="item.token" class="tpl-var-card">
          <div class="tpl-var-top">
            <button
              type="button"
              class="tpl-var-token"
              :title="`点击复制 ${item.token}`"
              @click="copyText(item.token, item.token)"
            >
              <code>{{ item.token }}</code>
              <span v-if="copiedKey === item.token" class="tpl-copied-tag">已复制</span>
            </button>
            <button
              v-if="item.canInsert"
              type="button"
              class="tpl-insert-btn"
              title="插入到上方模板编辑器"
              @click="insertToken(item.token)"
            >
              + 插入
            </button>
          </div>
          <div class="tpl-var-desc">{{ item.desc }}</div>
          <div v-if="item.example || item.scope" class="tpl-var-meta">
            <span v-if="item.scope" class="tpl-var-scope">{{ item.scope }}</span>
            <span v-if="item.example" class="tpl-var-example">示例：{{ item.example }}</span>
          </div>
        </div>
      </div>
      <div v-else class="tpl-var-empty">未找到匹配的模板变量</div>

      <p class="tpl-vars-note">
        集号从事件内容中提取，缺集、错误、订阅完结等事件不一定对应某一集，建议保留 <code>${text}</code>。
        番剧信息取决于订阅已获取的数据，无法获取集标题时会回退为「第 N 集」。
        <code>${itemTitle}</code>、<code>${resolution}</code> 仅用于重命名模板，不适用于通知模板。
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const presets = [
  {
    key: 'compact',
    label: '简洁模板',
    content: `\${emoji} \${action}
\${title} · S\${seasonFormat}E\${episodeFormat}
进度：\${currentEpisodeNumber}/\${totalEpisodeNumber}
\${text}`,
  },
  {
    key: 'detailed',
    label: '详细模板',
    content: `\${emoji} \${action}
标题：\${title}
日文标题：\${jpTitle}
评分：\${score}
字幕组：\${subgroup}
季 / 集：\${season} / \${episode}
进度：\${currentEpisodeNumber}/\${totalEpisodeNumber}
首播：\${year}年\${month}月\${date}日
TMDB 标题：\${themoviedbName}
TMDB ID：\${tmdbid}
TMDB：\${tmdburl}
Bangumi：\${bgmUrl}
TMDB 集标题：\${episodeTitle}
Bangumi 集标题：\${bgmEpisodeTitle}
Bangumi 日文集标题：\${bgmJpEpisodeTitle}
下载位置：\${downloadPath}
事件内容：\${text}`,
  },
]

const sampleEvents = [
  { key: 'start', emoji: '🎈', action: '开始下载', text: '正在下载 葬送的芙莉莲 第 28 集' },
  { key: 'done', emoji: '🎉', action: '下载完成', text: '葬送的芙莉莲 第 28 集 已下载完成' },
  { key: 'omit', emoji: '⚠️', action: '缺集', text: '检测到缺少第 27 集，请检查 RSS 源' },
  { key: 'error', emoji: '❌', action: '错误', text: '下载器连接超时，请检查网络或配置' },
  { key: 'end', emoji: '🏁', action: '订阅完结', text: '葬送的芙莉莲 已完结，已自动禁用订阅' },
]

const categories = [
  { key: 'all', label: '全部' },
  { key: 'event', label: '事件与进度' },
  { key: 'anime', label: '番剧信息' },
  { key: 'channel', label: '渠道专用' },
]

const variables = [
  { token: '${emoji}', category: 'event', desc: '事件对应的 Emoji', example: '🎈 / 🎉 / ❌', canInsert: true },
  { token: '${action}', category: 'event', desc: '事件名称', example: '开始下载 / 下载完成', canInsert: true },
  { token: '${text}', category: 'event', desc: '本次事件的具体内容', example: '下载提示、错误信息等', canInsert: true },
  { token: '${season}', category: 'event', desc: '季号', example: '1', canInsert: true },
  { token: '${seasonFormat}', category: 'event', desc: '补零季号', example: '01', canInsert: true },
  { token: '${episode}', category: 'event', desc: '集号', example: '28', canInsert: true },
  { token: '${episodeFormat}', category: 'event', desc: '补零集号', example: '28', canInsert: true },
  { token: '${currentEpisodeNumber}', category: 'event', desc: '当前订阅进度', example: '28', canInsert: true },
  { token: '${totalEpisodeNumber}', category: 'event', desc: '总集数', example: '28', canInsert: true },
  { token: '${downloadPath}', category: 'event', desc: '订阅的下载目录', example: '/Media/番剧/葬送的芙莉莲/Season 1', canInsert: true },

  { token: '${title}', category: 'anime', desc: '订阅标题', example: '葬送的芙莉莲', canInsert: true },
  { token: '${jpTitle}', category: 'anime', desc: 'Bangumi 日文标题', example: '葬送のフリーレン', canInsert: true },
  { token: '${score}', category: 'anime', desc: '评分', example: '8.7', canInsert: true },
  { token: '${subgroup}', category: 'anime', desc: '字幕组', example: 'LoliHouse', canInsert: true },
  { token: '${year}', category: 'anime', desc: '首播年份', example: '2023', canInsert: true },
  { token: '${month}', category: 'anime', desc: '首播月份', example: '09', canInsert: true },
  { token: '${date}', category: 'anime', desc: '首播日期', example: '29', canInsert: true },
  { token: '${themoviedbName}', category: 'anime', desc: 'TMDB 标题', example: '葬送的芙莉莲', canInsert: true },
  { token: '${tmdbid}', category: 'anime', desc: 'TMDB ID', example: '209867', canInsert: true },
  { token: '${tmdburl}', category: 'anime', desc: 'TMDB 页面链接', example: 'https://www.themoviedb.org/tv/209867', canInsert: true },
  { token: '${bgmUrl}', category: 'anime', desc: 'Bangumi 页面链接', example: 'https://bgm.tv/subject/400602', canInsert: true },
  { token: '${episodeTitle}', category: 'anime', desc: 'TMDB 集标题', example: '还会再见的，所以不会害羞', canInsert: true },
  { token: '${bgmEpisodeTitle}', category: 'anime', desc: 'Bangumi 中文集标题', example: '还会再见的，所以不会害羞', canInsert: true },
  { token: '${bgmJpEpisodeTitle}', category: 'anime', desc: 'Bangumi 日文集标题', example: 'また会ったときに恥ずかしいからね', canInsert: true },

  { token: '${notification}', category: 'channel', desc: '全局模板生成的完整通知正文（请勿填入全局模板）', scope: '渠道模板 / Webhook', canInsert: false },
  { token: '${comment}', category: 'channel', desc: '当前通知配置的备注，未填写时为「无备注」', scope: '渠道模板 / Shell', canInsert: false },
  { token: '${image}', category: 'channel', desc: '番剧封面图片链接', scope: 'Webhook URL / Body', canInsert: false },
  { token: '${imageBase64}', category: 'channel', desc: '本地封面的 Base64 内容（不含前缀）', scope: 'Webhook Body', canInsert: false },
]

const activePreset = ref('compact')
const templateText = ref(presets[0].content)
const selectedEventKey = ref('done')
const activeCategory = ref('all')
const searchQuery = ref('')
const copiedKey = ref('')
const textareaRef = ref(null)
let copyTimer = null

const currentEvent = computed(() => sampleEvents.find((e) => e.key === selectedEventKey.value) ?? sampleEvents[0])

const renderedPreview = computed(() => {
  const ev = currentEvent.value
  const map = {
    emoji: ev.emoji,
    action: ev.action,
    text: ev.text,
    title: '葬送的芙莉莲',
    jpTitle: '葬送のフリーレン',
    score: '8.7',
    subgroup: 'LoliHouse',
    season: '1',
    seasonFormat: '01',
    episode: '28',
    episodeFormat: '28',
    currentEpisodeNumber: '28',
    totalEpisodeNumber: '28',
    year: '2023',
    month: '09',
    date: '29',
    themoviedbName: '葬送的芙莉莲',
    tmdbid: '209867',
    tmdburl: 'https://www.themoviedb.org/tv/209867',
    bgmUrl: 'https://bgm.tv/subject/400602',
    episodeTitle: '还会再见的，所以不会害羞',
    bgmEpisodeTitle: '还会再见的，所以不会害羞',
    bgmJpEpisodeTitle: 'また会ったときに恥ずかしいからね',
    downloadPath: '/Media/番剧/葬送的芙莉莲/Season 1',
  }
  return templateText.value.replace(/\$\{(\w+)\}/g, (match, key) => (key in map ? map[key] : match))
})

const filteredVariables = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return variables.filter((item) => {
    if (activeCategory.value !== 'all' && item.category !== activeCategory.value) return false
    if (!q) return true
    return (
      item.token.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      (item.scope && item.scope.toLowerCase().includes(q))
    )
  })
})

function applyPreset(preset) {
  activePreset.value = preset.key
  templateText.value = preset.content
}

function insertToken(token) {
  const el = textareaRef.value
  if (el && typeof el.selectionStart === 'number') {
    const start = el.selectionStart
    const end = el.selectionEnd
    templateText.value = templateText.value.slice(0, start) + token + templateText.value.slice(end)
    activePreset.value = 'custom'
    requestAnimationFrame(() => {
      el.focus()
      const pos = start + token.length
      el.setSelectionRange(pos, pos)
    })
  } else {
    templateText.value += token
    activePreset.value = 'custom'
  }
}

async function copyText(text, key) {
  try {
    await navigator.clipboard.writeText(text)
    copiedKey.value = key
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copiedKey.value = ''
    }, 1500)
  } catch {
    // 忽略非安全上下文剪贴板权限异常
  }
}
</script>

<style scoped>
.tpl-wrap {
  margin: 1rem 0 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.tpl-playground {
  border-radius: 14px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(16px) saturate(150%);
  -webkit-backdrop-filter: blur(16px) saturate(150%);
  overflow: hidden;
}

.tpl-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  padding: 0.7rem 0.95rem;
  border-bottom: 1px solid var(--ani-border);
}

.tpl-presets {
  display: inline-flex;
  gap: 0.3rem;
  padding: 3px;
  border-radius: 9px;
  background: var(--ani-surface-subtle);
  border: 1px solid var(--ani-border);
}

.tpl-preset-btn {
  padding: 0.3rem 0.75rem;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.15s ease, background-color 0.15s ease;
}

.tpl-preset-btn.is-active {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.tpl-bar-right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem;
}

.tpl-event-select {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.78rem;
  color: var(--vp-c-text-2);
}

.tpl-event-select select {
  height: 32px;
  padding: 0 0.6rem;
  border-radius: 7px;
  border: 1px solid var(--ani-border-strong);
  background: var(--ani-surface-subtle);
  color: var(--vp-c-text-1);
  font-size: 0.78rem;
  font-weight: 500;
}

.tpl-copy-btn {
  display: inline-flex;
  align-items: center;
  height: 32px;
  padding: 0 0.75rem;
  border-radius: 7px;
  border: 1px solid var(--ani-border-strong);
  background: var(--ani-surface-subtle);
  color: var(--vp-c-text-1);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.tpl-copy-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.tpl-copy-btn.is-copied {
  border-color: #16a34a;
  color: #16a34a;
}

.tpl-split {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.tpl-pane {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.tpl-pane + .tpl-pane {
  border-left: 1px solid var(--ani-border);
}

.tpl-pane-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  height: 36px;
  padding: 0 0.9rem;
  border-bottom: 1px solid var(--ani-border);
  font-size: 0.75rem;
  font-weight: 600;
  white-space: nowrap;
  color: var(--vp-c-text-2);
  background: var(--ani-surface-subtle);
}

.tpl-pane-hint {
  font-weight: 500;
  opacity: 0.85;
}

.tpl-pane-hint code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.74rem;
}

.tpl-editor {
  width: 100%;
  flex: 1;
  min-height: 200px;
  padding: 0.85rem 0.95rem;
  border: none;
  outline: none;
  resize: vertical;
  background: transparent;
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 0.8rem;
  line-height: 1.65;
}

.tpl-preview {
  margin: 0;
  flex: 1;
  min-height: 200px;
  padding: 0.85rem 0.95rem;
  white-space: pre-wrap;
  word-break: break-word;
  font-family: var(--vp-font-family-base);
  font-size: 0.84rem;
  line-height: 1.68;
  color: var(--vp-c-text-1);
  background: transparent;
}

.tpl-vars-section {
  scroll-margin-top: 5.5rem;
}

.tpl-vars-head {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 0.9rem;
}

.tpl-vars-head h3 {
  margin: 0;
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.tpl-vars-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
}

.tpl-cat-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.tpl-cat-btn {
  padding: 0.28rem 0.7rem;
  border-radius: 999px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  color: var(--vp-c-text-2);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
}

.tpl-cat-btn.is-active {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border-color: rgba(217, 78, 42, 0.26);
}

.tpl-search {
  width: 210px;
  max-width: 100%;
  padding: 0.34rem 0.72rem;
  border-radius: 9px;
  border: 1px solid var(--ani-border-strong);
  background: var(--ani-surface);
  color: var(--vp-c-text-1);
  font-size: 0.8rem;
  outline: none;
}

.tpl-search:focus {
  border-color: var(--vp-c-brand-1);
}

.tpl-var-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.65rem;
}

.tpl-var-card {
  padding: 0.72rem 0.85rem;
  border-radius: 11px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  display: flex;
  flex-direction: column;
  gap: 0.32rem;
  transition: border-color 0.15s ease;
}

.tpl-var-card:hover {
  border-color: var(--ani-border-strong);
}

.tpl-var-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.tpl-var-token {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  text-align: left;
}

.tpl-var-token code {
  padding: 0.14rem 0.42rem;
  border-radius: 6px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.tpl-copied-tag {
  font-size: 0.7rem;
  font-weight: 600;
  color: #16a34a;
}

.tpl-insert-btn {
  padding: 0.14rem 0.48rem;
  border-radius: 6px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-subtle);
  color: var(--vp-c-text-2);
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.tpl-insert-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.tpl-var-desc {
  font-size: 0.84rem;
  line-height: 1.5;
  color: var(--vp-c-text-1);
}

.tpl-var-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.75rem;
  color: var(--vp-c-text-2);
}

.tpl-var-scope {
  padding: 0.08rem 0.42rem;
  border-radius: 5px;
  background: var(--ani-surface-subtle);
  border: 1px solid var(--ani-border);
  font-weight: 500;
}

.tpl-var-empty {
  padding: 1.5rem;
  text-align: center;
  border-radius: 11px;
  border: 1px dashed var(--ani-border);
  font-size: 0.86rem;
  color: var(--vp-c-text-2);
}

.tpl-vars-note {
  margin: 0.85rem 0 0;
  font-size: 0.82rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.tpl-vars-note code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
}

@media (max-width: 720px) {
  .tpl-split,
  .tpl-var-grid {
    grid-template-columns: 1fr;
  }

  .tpl-pane + .tpl-pane {
    border-left: none;
    border-top: 1px solid var(--ani-border);
  }

  .tpl-search {
    width: 100%;
  }
}
</style>

<style>
html.dark .tpl-playground,
html.dark .tpl-var-card,
html.dark .tpl-cat-btn,
html.dark .tpl-search {
  background: rgba(255, 255, 255, 0.045);
  border-color: rgba(255, 255, 255, 0.1);
}

html.dark .tpl-presets,
html.dark .tpl-pane-head,
html.dark .tpl-event-select select,
html.dark .tpl-copy-btn,
html.dark .tpl-insert-btn,
html.dark .tpl-var-scope {
  background: rgba(10, 12, 18, 0.42);
  border-color: rgba(255, 255, 255, 0.1);
}
</style>
