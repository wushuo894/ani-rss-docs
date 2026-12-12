<template>
  <div class="ce-wrap vp-raw">
    <!-- 实时正则演练场 -->
    <div class="ce-card">
      <div class="ce-card-head">
        <div class="ae-head-copy">
          <h3>在线集数正则测试器</h3>
          <p>选择常见场景预设，或直接粘贴你的番剧标题测试提取结果（支持指定捕获组索引，如多数字混淆场景）。</p>
        </div>
        <button
          type="button"
          class="ce-copy-btn"
          :class="{ 'is-copied': copiedKey === 'regex' }"
          @click="copyText(pattern, 'regex')"
        >
          {{ copiedKey === 'regex' ? '已复制正则' : '复制当前正则' }}
        </button>
      </div>

      <!-- 预设胶囊 -->
      <div class="ce-presets">
        <button
          v-for="p in presets"
          :key="p.key"
          type="button"
          class="ce-preset"
          :class="{ 'is-active': activePreset === p.key }"
          @click="applyPreset(p)"
        >
          {{ p.label }}
        </button>
      </div>

      <!-- 输入区 -->
      <div class="ce-inputs">
        <label class="ce-field ce-field--full">
          <span class="ce-label">测试标题</span>
          <input v-model="sampleTitle" type="text" class="ce-input" spellcheck="false" />
        </label>
        <label class="ce-field">
          <span class="ce-label">正则表达式</span>
          <input v-model="pattern" type="text" class="ce-input" spellcheck="false" />
        </label>
        <label class="ce-field ce-field--group">
          <span class="ce-label">捕获组索引</span>
          <input v-model.number="groupIndex" type="number" min="1" max="9" class="ce-input" />
        </label>
      </div>

      <!-- 实时结果条 -->
      <div class="ce-result" :class="matchResult.ok ? 'is-ok' : 'is-err'">
        <div class="ce-result-badge">
          {{ matchResult.ok ? `匹配成功 · 第 ${matchResult.episode} 集` : matchResult.error }}
        </div>
        <div v-if="matchResult.ok" class="ce-result-meta">
          <span>完整命中：<code>{{ matchResult.full }}</code></span>
          <span>·</span>
          <span>捕获组 #{{ groupIndex }}：<code>{{ matchResult.episode }}</code></span>
          <span v-if="activeNote">· {{ activeNote }}</span>
        </div>
      </div>
    </div>

    <!-- 万能公式 + 速查符号 -->
    <div class="ce-card">
      <div class="ce-card-head">
        <div class="ae-head-copy">
          <h3>核心符号与万能公式</h3>
          <p>日常只需记住这 6 个符号，并尽量带上集数前后的特征字符（如 <code>[]</code>、<code>-</code>、<code>EP</code>）避免误中分辨率或年份。</p>
        </div>
        <button
          type="button"
          class="ce-formula-btn"
          :class="{ 'is-copied': copiedKey === 'formula' }"
          @click="copyText('\\d+(\\.\\d+)?', 'formula')"
        >
          <span>万能数字公式：</span>
          <code>\d+(\.\d+)?</code>
          <span class="ce-formula-tag">{{ copiedKey === 'formula' ? '已复制' : '复制' }}</span>
        </button>
      </div>

      <div class="ce-sym-grid">
        <div v-for="s in symbols" :key="s.sym" class="ce-sym-item">
          <div class="ce-sym-top">
            <code class="ce-sym-code">{{ s.sym }}</code>
            <span class="ce-sym-name">{{ s.name }}</span>
          </div>
          <div class="ce-sym-ex">
            例 <code>{{ s.ex }}</code> → {{ s.res }}
          </div>
        </div>
      </div>

      <div class="ce-tools-bar">
        <span>进阶调试工具：</span>
        <a href="https://regex101.com/" target="_blank" rel="noopener noreferrer">Regex101（推荐）↗</a>
        <span>·</span>
        <a href="https://regexr.com/" target="_blank" rel="noopener noreferrer">RegExr ↗</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import {computed, ref} from 'vue'

const presets = [
  {
    key: 'dash',
    label: '标准 - 分隔',
    title: '[LoliHouse] Fumetsu no Anata e S3 - 01 [WebRip 1080p]',
    pattern: '- (\\d+(\\.\\d+)?)',
    group: 1,
    note: '匹配 "- " 后的整数或小数集数',
  },
  {
    key: 'bracket',
    label: '方括号 [01]',
    title: '[雪飘工作室][公主协奏管弦乐][01][简繁外挂]',
    pattern: '\\[(\\d+(\\.\\d+)?)\\]',
    group: 1,
    note: '转义 \\[ \\] 匹配字面中括号',
  },
  {
    key: 'star',
    label: '特殊符号 ★',
    title: '六四位元字幕组★跨越种族与你相恋★01★1920x1080',
    pattern: '★(\\d+(\\.\\d+)?)★',
    group: 1,
    note: '用前后特殊符号精准定位',
  },
  {
    key: 'ep',
    label: '前缀 EP / OVA',
    title: '[Example] Anime Title - EP01 [1080p]',
    pattern: '(?:EP|OVA|SP)(\\d+(\\.\\d+)?)',
    group: 1,
    note: '同时兼容 EP / OVA / SP 前缀',
  },
  {
    key: 'cn',
    label: '中文 第x话',
    title: '[Example] Anime Title - 第01话 [1080p]',
    pattern: '第(\\d+(\\.\\d+)?)话',
    group: 1,
    note: '匹配中文「第x话」格式',
  },
  {
    key: 'group2',
    label: '多数字指定组 #2',
    title: '[GM-Team][国漫][师兄啊师兄][2023][122][GB][4K]',
    pattern: '\\[(\\d+)\\]\\[(\\d+)( ?END)?\\]',
    group: 2,
    note: '组 1 为年份 2023，通过索引 2 精准提取 122',
  },
]

const symbols = [
  {sym: '\\d', name: '单个数字', ex: '\\d', res: '1'},
  {sym: '+', name: '一个或多个', ex: '\\d+', res: '01, 12'},
  {sym: '\\.', name: '字面小数点', ex: '\\.\\d+', res: '.5'},
  {sym: '?', name: '0 次或 1 次', ex: 'v\\d?', res: 'v, v2'},
  {sym: '()', name: '捕获组', ex: '(\\d+)', res: '提取括号内容'},
  {sym: '\\[ \\]', name: '字面中括号', ex: '\\[\\d+\\]', res: '[01]'},
]

const activePreset = ref(presets[0].key)
const sampleTitle = ref(presets[0].title)
const pattern = ref(presets[0].pattern)
const groupIndex = ref(presets[0].group)
const activeNote = ref(presets[0].note)
const copiedKey = ref('')
let timer = null

const applyPreset = (p) => {
  activePreset.value = p.key
  sampleTitle.value = p.title
  pattern.value = p.pattern
  groupIndex.value = p.group
  activeNote.value = p.note
}

const matchResult = computed(() => {
  if (!pattern.value) {
    return {ok: false, error: '请输入正则表达式'}
  }
  try {
    const reg = new RegExp(pattern.value)
    const m = reg.exec(sampleTitle.value)
    if (!m) {
      return {ok: false, error: '未匹配到内容，请调整正则表达式'}
    }
    const idx = Math.max(1, Number(groupIndex.value) || 1)
    if (m[idx] === undefined) {
      return {ok: false, error: `匹配成功，但不存在第 ${idx} 个捕获组`}
    }
    return {ok: true, full: m[0], episode: m[idx]}
  } catch (e) {
    return {ok: false, error: `正则语法错误：${e.message}`}
  }
})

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
.ce-wrap {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 1rem 0 1.5rem;
}

.ce-card {
  padding: var(--ani-doc-card-padding, 20px 22px);
  border-radius: var(--ani-doc-card-radius, 14px);
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.ce-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.9rem;
  flex-wrap: wrap;
  margin-bottom: 0.85rem;
}

.ae-head-copy h3 {
  margin: 0 0 0.25rem;
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.ae-head-copy p {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.ce-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 0.9rem;
}

.ce-preset {
  height: 28px;
  padding: 0 0.7rem;
  border-radius: 999px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  color: var(--vp-c-text-2);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
}

.ce-preset:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.ce-preset.is-active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.ce-inputs {
  display: grid;
  grid-template-columns: 1fr 120px;
  gap: 0.7rem;
  margin-bottom: 0.85rem;
}

.ce-field {
  display: flex;
  flex-direction: column;
  gap: 0.28rem;
  min-width: 0;
}

.ce-field--full {
  grid-column: 1 / -1;
}

.ce-label {
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.ce-input {
  height: 36px;
  padding: 0 0.72rem;
  border-radius: 8px;
  border: 1px solid var(--ani-border);
  background: var(--ani-code-bg);
  color: var(--vp-c-text-1);
  font-size: 0.83rem;
  font-family: var(--vp-font-family-mono);
  outline: none;
}

.ce-input:focus {
  border-color: var(--vp-c-brand-1);
}

.ce-result {
  padding: 0.75rem 0.9rem;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.ce-result.is-ok {
  border-color: rgba(34, 197, 94, 0.35);
  background: rgba(34, 197, 94, 0.08);
}

.ce-result.is-err {
  border-color: rgba(239, 68, 68, 0.35);
  background: rgba(239, 68, 68, 0.08);
}

.ce-result-badge {
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.ce-result.is-ok .ce-result-badge {
  color: #16a34a;
}

.ce-result.is-err .ce-result-badge {
  color: #dc2626;
}

.ce-result-meta {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
}

.ce-copy-btn,
.ce-formula-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  height: 30px;
  padding: 0 0.7rem;
  border-radius: 8px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  color: var(--vp-c-text-2);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.ce-copy-btn:hover,
.ce-formula-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.ce-copy-btn.is-copied,
.ce-formula-btn.is-copied {
  border-color: #22c55e;
  color: #16a34a;
}

.ce-formula-tag {
  color: var(--vp-c-brand-1);
}

.ce-sym-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.65rem;
  margin-bottom: 0.85rem;
}

.ce-sym-item {
  padding: 0.65rem 0.78rem;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
}

.ce-sym-top {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.25rem;
}

.ce-sym-code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

.ce-sym-name {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.ce-sym-ex {
  font-size: 0.76rem;
  color: var(--vp-c-text-2);
}

.ce-tools-bar {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
}

.ce-tools-bar a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 600;
}

.ce-tools-bar a:hover {
  text-decoration: underline;
}

.ce-wrap code:not(.ce-sym-code) {
  font-family: var(--vp-font-family-mono);
  font-size: 0.82em;
  padding: 0.1rem 0.34rem;
  border-radius: 5px;
  background: var(--ani-inline-code-bg);
  color: var(--vp-c-text-1);
}

@media (max-width: 720px) {
  .ce-inputs,
  .ce-sym-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
.ce-wrap {
  --ani-border: rgba(15, 23, 42, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.68);
  --ani-surface-muted: rgba(15, 23, 42, 0.032);
  --ani-code-bg: rgba(15, 23, 42, 0.04);
  --ani-inline-code-bg: rgba(15, 23, 42, 0.065);
}

html.dark .ce-wrap {
  --ani-border: rgba(255, 255, 255, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.055);
  --ani-surface-muted: rgba(10, 12, 18, 0.36);
  --ani-code-bg: rgba(10, 12, 18, 0.48);
  --ani-inline-code-bg: rgba(255, 255, 255, 0.08);
}

html.dark .ce-wrap .ce-result.is-ok .ce-result-badge,
html.dark .ce-wrap .ce-copy-btn.is-copied,
html.dark .ce-wrap .ce-formula-btn.is-copied {
  color: #4ade80;
}

html.dark .ce-wrap .ce-result.is-err .ce-result-badge {
  color: #f87171;
}
</style>
