<template>
  <div class="wmb-wrap vp-raw">
    <div class="wmb-grid">
      <!-- 左侧：交互式 webui.json 生成器 -->
      <div class="wmb-card">
        <div class="wmb-head">
          <div class="wmb-title-group">
            <v-icon icon="mdi-code-json" size="18" class="wmb-icon" />
            <span>webui.json 生成器</span>
          </div>
          <div class="wmb-actions">
            <button
              type="button"
              class="wmb-btn"
              :class="{ 'is-copied': copied }"
              @click="copyJson"
            >
              {{ copied ? '已复制' : '复制' }}
            </button>
            <button type="button" class="wmb-btn is-primary" @click="downloadJson">
              下载
            </button>
          </div>
        </div>

        <div class="wmb-fields">
          <label class="wmb-field">
            <span>owner <small>用户名 / 组织</small></span>
            <input v-model="manifest.owner" type="text" spellcheck="false" placeholder="your-github-name" />
          </label>
          <label class="wmb-field">
            <span>repo <small>仓库名</small></span>
            <input v-model="manifest.repo" type="text" spellcheck="false" placeholder="my-ani-rss-webui" />
          </label>
          <label class="wmb-field">
            <span>version <small>不带 v</small></span>
            <input v-model="manifest.version" type="text" spellcheck="false" placeholder="1.2.3" />
          </label>
          <label class="wmb-field">
            <span>filename <small>Release 附件名</small></span>
            <input v-model="manifest.filename" type="text" spellcheck="false" placeholder="my-webui.zip" />
          </label>
        </div>

        <pre class="wmb-preview"><code>{{ jsonOutput }}</code></pre>
      </div>

      <!-- 右侧：ZIP 目录结构与关键规则 -->
      <div class="wmb-card">
        <div class="wmb-head">
          <div class="wmb-title-group">
            <v-icon icon="mdi-folder-zip-outline" size="18" class="wmb-icon" />
            <span>ZIP 包目录结构</span>
          </div>
          <span class="wmb-pill">必须平铺根目录</span>
        </div>

        <pre class="wmb-tree"><code>{{ zipTree }}</code></pre>

        <ul class="wmb-rules">
          <li><strong>勿套外层目录</strong>：不能多套 <code>dist/</code> 或 <code>webui/</code>，<code>index.html</code> 与 <code>webui.json</code> 必须在根目录。</li>
          <li><strong>格式与体积</strong>：扩展名须为小写 <code>.zip</code>，单文件及请求默认上限 <code>50MB</code>。</li>
          <li><strong>公开静态文件</strong>：<code>webui.json</code> 可从站点根路径直接读取，<strong>切勿放入密钥或 Token</strong>。</li>
          <li><strong>仅识别 4 个字段</strong>：后端不识别自定义字段（如 <code>minBackendVersion</code>），上传仅校验扩展名和根目录是否存在 <code>webui.json</code>。</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import {computed, reactive, ref} from 'vue'

const manifest = reactive({
  owner: 'your-github-name',
  repo: 'my-ani-rss-webui',
  version: '1.2.3',
  filename: 'my-webui.zip',
})

const copied = ref(false)
let timer = null

const jsonOutput = computed(() =>
  JSON.stringify(
    {
      owner: manifest.owner.trim() || 'your-github-name',
      repo: manifest.repo.trim() || 'my-ani-rss-webui',
      version: manifest.version.trim() || '1.2.3',
      filename: manifest.filename.trim() || 'my-webui.zip',
    },
    null,
    2
  )
)

const zipTree = computed(() => {
  const name = manifest.filename.trim() || 'my-webui.zip'
  return `${name}
├── index.html
├── webui.json
├── favicon.ico
└── assets/
    ├── app-a1b2c3.js
    └── app-d4e5f6.css`
})

const copyJson = async () => {
  try {
    await navigator.clipboard.writeText(jsonOutput.value)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => {
      copied.value = false
    }, 1500)
  } catch {
    // 忽略剪贴板权限异常
  }
}

const downloadJson = () => {
  const blob = new Blob([jsonOutput.value + '\n'], {type: 'application/json;charset=utf-8'})
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'webui.json'
  document.body.appendChild(a)
  a.click()
  URL.revokeObjectURL(url)
  document.body.removeChild(a)
}
</script>

<style scoped>
.wmb-wrap {
  margin: 1rem 0 1.5rem;
}

.wmb-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem;
}

.wmb-card {
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(16px) saturate(150%);
  -webkit-backdrop-filter: blur(16px) saturate(150%);
  overflow: hidden;
  min-width: 0;
}

.wmb-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  height: 44px;
  padding: 0 0.95rem;
  border-bottom: 1px solid var(--ani-border);
  background: var(--ani-surface-subtle);
}

.wmb-title-group {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.wmb-icon {
  color: var(--vp-c-brand-1);
}

.wmb-actions {
  display: inline-flex;
  gap: 0.4rem;
}

.wmb-btn {
  height: 26px;
  padding: 0 0.62rem;
  border-radius: 6px;
  border: 1px solid var(--ani-border-strong);
  background: var(--ani-surface);
  color: var(--vp-c-text-2);
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
}

.wmb-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.wmb-btn.is-primary {
  border-color: transparent;
  background: var(--vp-c-brand-1);
  color: #ffffff;
}

.wmb-btn.is-primary:hover {
  background: var(--vp-c-brand-2);
  color: #ffffff;
}

.wmb-btn.is-copied {
  border-color: #16a34a;
  color: #16a34a;
}

.wmb-pill {
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.wmb-fields {
  padding: 0.85rem 0.95rem;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.65rem;
  border-bottom: 1px solid var(--ani-border);
}

.wmb-field {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.3rem;
  min-width: 0;
}

.wmb-field span {
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
  font-size: 0.74rem;
  font-weight: 650;
  color: var(--vp-c-text-1);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.wmb-field small {
  font-weight: 450;
  color: var(--vp-c-text-2);
  overflow: hidden;
  text-overflow: ellipsis;
}

.wmb-field input {
  width: 100%;
  height: 32px;
  padding: 0 0.6rem;
  border-radius: 7px;
  border: 1px solid var(--ani-border-strong);
  background: var(--ani-surface-subtle);
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  outline: none;
}

.wmb-field input:focus {
  border-color: var(--vp-c-brand-1);
}

.wmb-preview,
.wmb-tree {
  margin: 0;
  padding: 0.85rem 0.95rem;
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  line-height: 1.6;
  color: var(--vp-c-text-1);
  overflow-x: auto;
}

.wmb-tree {
  border-bottom: 1px solid var(--ani-border);
  background: var(--ani-surface-subtle);
}

.wmb-rules {
  margin: 0;
  padding: 0.85rem 1rem 0.95rem 1.85rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  font-size: 0.82rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.wmb-rules strong {
  color: var(--vp-c-text-1);
}

.wmb-rules code {
  padding: 0.08em 0.34em;
  border-radius: 5px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.82em;
  background: var(--ani-surface-subtle);
  border: 1px solid var(--ani-border);
  color: var(--vp-c-text-1);
}

@media (max-width: 780px) {
  .wmb-grid,
  .wmb-fields {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
html.dark .wmb-card {
  background: rgba(255, 255, 255, 0.045);
  border-color: rgba(255, 255, 255, 0.1);
}

html.dark .wmb-head,
html.dark .wmb-field input,
html.dark .wmb-tree {
  background: rgba(10, 12, 18, 0.42);
  border-color: rgba(255, 255, 255, 0.09);
}
</style>
