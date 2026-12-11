<template>
  <div class="br-wrap vp-raw">
    <!-- 重命名模板与实时预览 -->
    <div id="rename-template" class="br-card">
      <div class="br-card-head">
        <div class="br-head-copy">
          <h3>重命名模板与变量</h3>
          <p>自动命名视频与外挂字幕且<strong>不影响 BT 做种</strong>；点击下方变量可复制到剪贴板，或在输入框实时预览效果。</p>
        </div>
        <div class="br-head-actions">
          <button type="button" class="br-btn" @click="resetTpl">恢复默认</button>
          <button
            type="button"
            class="br-btn is-primary"
            @click="copyText(tpl, 'tpl')"
          >
            {{ copiedKey === 'tpl' ? '已复制模板' : '复制模板' }}
          </button>
        </div>
      </div>

      <div class="br-preview-box">
        <label class="br-input-row">
          <span>当前模板</span>
          <input v-model="tpl" type="text" spellcheck="false" />
        </label>
        <div class="br-result-row">
          <span>预览结果</span>
          <code class="br-result-code">{{ previewName }}.mkv</code>
        </div>
        <div v-show="!hasEpisodeToken" class="br-danger">
          模板中必须包含 <code>S&#36;{seasonFormat}E&#36;{episodeFormat}</code> 或 <code>S&#36;{season}E&#36;{episode}</code>，否则无法正常重命名。
        </div>
      </div>

      <div class="br-var-grid">
        <button
          v-for="v in templateVars"
          :key="v.token"
          type="button"
          class="br-var-item"
          :class="{ 'is-copied': copiedKey === v.token }"
          :title="`点击复制 ${v.token}`"
          @click="copyText(v.token, v.token)"
        >
          <div class="br-var-top">
            <code>{{ v.token }}</code>
            <span>{{ copiedKey === v.token ? '已复制' : v.label }}</span>
          </div>
          <div class="br-var-ex">{{ v.example }}</div>
        </button>
      </div>
    </div>

    <!-- 核心策略开关 -->
    <div class="br-card">
      <div class="br-card-head">
        <div class="br-head-copy">
          <h3>重命名策略与字幕目录</h3>
          <p>控制执行间隔、文件名截断、年份/ID 清理与外挂字幕目录。</p>
        </div>
      </div>

      <div class="br-kv-list">
        <div class="br-kv-row">
          <span class="br-kv-k">自动重命名 / 间隔</span>
          <span class="br-kv-v">开启后按设定的秒级间隔自动重命名下载完成的视频与字幕；支持与下载器联动且不中断做种。</span>
        </div>
        <div class="br-kv-row">
          <span class="br-kv-k">最大文件名长度</span>
          <span class="br-kv-v">超过则自动截断（不含扩展名，如 <code>S01E01.mkv</code> 长度为 <code>6</code>）。设为 <code>0</code> 不截断；过短可能截断季/集信息。</span>
        </div>
        <div class="br-kv-row">
          <span class="br-kv-k">剔除年份 / TMDB ID</span>
          <span class="br-kv-v">重命名时自动移除标题中的 <code>(2024)</code> 或 <code>[tmdbid=242143]</code>，让文件名更清爽。</span>
        </div>
        <div id="subtitle-folder" class="br-kv-row">
          <span class="br-kv-k">字幕独立文件夹</span>
          <span class="br-kv-v">仅支持 <strong>qBittorrent</strong> 且需开启自动重命名。填写相对子目录（如 <code>Subs</code>）后，外挂字幕移至 <code>Subs/[ANi] 标题 S01E01.chs.ass</code>，视频留在原目录（自动加载取决于播放器）。</span>
        </div>
      </div>
    </div>

    <!-- 日志示例 -->
    <div class="br-card">
      <div class="br-card-head">
        <div class="br-head-copy">
          <h3>重命名日志示例</h3>
          <p>视频与多语言外挂字幕会同步按规则重命名。</p>
        </div>
      </div>
      <pre class="br-log"><code>INFO TorrentUtil - 重命名 [FLsnow][Wonderful_Precure！][31][1080P].mkv ==&gt; Wonderful 光之美少女！ S01E31.mkv
INFO TorrentUtil - 重命名 [FLsnow][Wonderful_Precure！][31][1080P].cht.ass ==&gt; Wonderful 光之美少女！ S01E31.cht.ass
INFO TorrentUtil - 重命名 [FLsnow][Wonderful_Precure！][31][1080P].chs.ass ==&gt; Wonderful 光之美少女！ S01E31.chs.ass</code></pre>
    </div>
  </div>
</template>

<script setup>
import {computed, ref} from 'vue'

const DEFAULT_TPL = '[${subgroup}] ${title} S${seasonFormat}E${episodeFormat}'
const tpl = ref(DEFAULT_TPL)
const copiedKey = ref('')
let timer = null

const templateVars = [
  {token: '${title}', label: '标题', example: 'Re：从零开始的异世界生活'},
  {token: '${themoviedbName}', label: 'TMDB 标题', example: 'Re：从零开始的异世界生活'},
  {token: '${jpTitle}', label: 'BGM 日文标题', example: 'Re:ゼロから始める異世界生活'},
  {token: '${subgroup}', label: '字幕组', example: 'ANi'},
  {token: '${seasonFormat}', label: '季（补零）', example: '01'},
  {token: '${season}', label: '季', example: '1'},
  {token: '${episodeFormat}', label: '集（补零）', example: '01'},
  {token: '${episode}', label: '集', example: '1'},
  {token: '${resolution}', label: '分辨率', example: '1080p'},
  {token: '${tmdbid}', label: 'TMDB ID', example: '65942'},
  {token: '${bgmId}', label: 'BGM ID', example: '140001'},
  {token: '${episodeTitle}', label: 'TMDB 集标题', example: '起始的终结与终结的起始'},
  {token: '${bgmEpisodeTitle}', label: 'BGM 集标题', example: '起始的终结与终结的起始'},
  {token: '${bgmJpEpisodeTitle}', label: 'BGM 日文集标题', example: '始まりの終わりと終わりの始まり'},
  {token: '${itemTitle}', label: '原始标题', example: '[ANi] Re：从零开始的异世界生活 第三季 - 01 [1080P]'},
]

const sampleMap = Object.fromEntries(templateVars.map((item) => [item.token, item.example]))

// 实时替换模板变量生成预览文件名
const previewName = computed(() => {
  let out = tpl.value || ''
  for (const [k, v] of Object.entries(sampleMap)) {
    out = out.split(k).join(v)
  }
  return out.trim() || '(空文件名)'
})

// 校验模板是否包含必备的季集占位符
const hasEpisodeToken = computed(() => {
  return tpl.value.includes('S${seasonFormat}E${episodeFormat}') || tpl.value.includes('S${season}E${episode}')
})

function resetTpl() {
  tpl.value = DEFAULT_TPL
}

async function copyText(text, key) {
  try {
    await navigator.clipboard.writeText(text)
    copiedKey.value = key
    clearTimeout(timer)
    timer = setTimeout(() => {
      copiedKey.value = ''
    }, 1500)
  } catch {
    // 忽略不支持剪贴板的环境
  }
}
</script>

<style scoped>
.br-wrap {
  --br-surface: rgba(255, 255, 255, 0.68);
  --br-surface-sub: rgba(15, 23, 42, 0.032);
  --br-border: rgba(15, 23, 42, 0.09);
  --br-text: #1c1c1e;
  --br-text-muted: #52525b;
  --br-accent: #e05a2b;
  --br-accent-soft: rgba(224, 90, 43, 0.1);
  --br-accent-border: rgba(224, 90, 43, 0.32);

  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 16px 0 24px;
  color: var(--br-text);
  font-size: 14px;
  line-height: 1.65;
}

.br-card {
  padding: 20px 22px;
  border-radius: 16px;
  background: var(--br-surface);
  border: 1px solid var(--br-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
  scroll-margin-top: 84px;
}

.br-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.br-head-copy h3 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: var(--br-text);
}

.br-head-copy p {
  margin: 0;
  font-size: 13.5px;
  color: var(--br-text-muted);
}

.br-head-actions {
  display: flex;
  gap: 8px;
}

.br-btn {
  padding: 6px 12px;
  border-radius: 9px;
  border: 1px solid var(--br-border);
  background: var(--br-surface-sub);
  color: var(--br-text);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.16s ease;
}

.br-btn.is-primary {
  background: var(--br-accent-soft);
  border-color: var(--br-accent-border);
  color: var(--br-accent);
}

.br-preview-box {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--br-surface-sub);
  border: 1px solid var(--br-accent-border);
  margin-bottom: 14px;
}

.br-input-row {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 12px;
  font-weight: 700;
  color: var(--br-text-muted);
}

.br-input-row input {
  padding: 8px 11px;
  border-radius: 8px;
  border: 1px solid var(--br-border);
  background: var(--br-surface);
  color: var(--br-text);
  font-size: 13px;
  font-family: var(--vp-font-family-mono);
}

.br-input-row input:focus {
  outline: none;
  border-color: var(--br-accent);
}

.br-result-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 12px;
  font-weight: 700;
  color: var(--br-text-muted);
}

.br-result-code {
  padding: 3px 8px;
  border-radius: 6px;
  background: var(--br-accent-soft);
  color: var(--br-accent);
  font-size: 12.5px;
  font-family: var(--vp-font-family-mono);
  word-break: break-all;
}

.br-danger {
  padding: 8px 11px;
  border-radius: 8px;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.28);
  color: #dc2626;
  font-size: 12.5px;
}

.br-danger code {
  font-family: var(--vp-font-family-mono);
}

.br-var-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.br-var-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--br-border);
  background: var(--br-surface-sub);
  text-align: left;
  cursor: pointer;
  transition: border-color 0.16s ease, transform 0.16s ease;
}

.br-var-item:hover,
.br-var-item.is-copied {
  border-color: var(--br-accent-border);
}

.br-var-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex-wrap: wrap;
}

.br-var-top code {
  color: var(--br-accent);
  font-size: 12px;
  font-weight: 700;
  font-family: var(--vp-font-family-mono);
  word-break: break-all;
}

.br-var-top span {
  font-size: 11px;
  color: var(--br-text-muted);
  white-space: nowrap;
}

.br-var-ex {
  font-size: 11.5px;
  color: var(--br-text-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.br-kv-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.br-kv-row {
  display: grid;
  grid-template-columns: 150px minmax(0, 1fr);
  gap: 12px;
  align-items: baseline;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--br-surface-sub);
  border: 1px solid var(--br-border);
  scroll-margin-top: 84px;
}

.br-kv-k {
  font-size: 13px;
  font-weight: 700;
  color: var(--br-text);
}

.br-kv-v {
  font-size: 13px;
  color: var(--br-text-muted);
}

.br-kv-v code {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--br-accent-soft);
  color: var(--br-accent);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
}

.br-log {
  margin: 0;
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--br-surface-sub);
  border: 1px solid var(--br-border);
  overflow-x: auto;
  font-size: 12px;
  line-height: 1.7;
  font-family: var(--vp-font-family-mono);
  color: var(--br-text-muted);
}

@media (max-width: 820px) {
  .br-var-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .br-var-grid,
  .br-kv-row {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
html.dark .br-wrap {
  --br-surface: rgba(255, 255, 255, 0.055);
  --br-surface-sub: rgba(10, 12, 18, 0.36);
  --br-border: rgba(255, 255, 255, 0.09);
  --br-text: #f4f4f6;
  --br-text-muted: #a8a8b3;
  --br-accent: #ff7a45;
  --br-accent-soft: rgba(255, 122, 69, 0.16);
  --br-accent-border: rgba(255, 122, 69, 0.36);
}

html.dark .br-danger {
  color: #f87171;
}
</style>
