<template>
  <div class="ctp-card vp-raw">
    <!-- 顶部标题与隐私保障提示 -->
    <div class="ctp-header">
      <div class="ctp-header-left">
        <span class="ctp-icon-badge">
          <v-icon icon="mdi-shield-key-outline" size="22" />
        </span>
        <div>
          <h3 class="ctp-title">本地重置登录凭据</h3>
          <p class="ctp-subtitle">导入配置文件后即可重新生成密码摘要并导出替换</p>
        </div>
      </div>
      <span class="ctp-privacy-pill">
        <v-icon icon="mdi-lock-check-outline" size="14" />
        <span>纯浏览器本地处理</span>
      </span>
    </div>

    <!-- 步骤 1：导入配置 -->
    <div class="ctp-section">
      <div class="ctp-step-label">
        <span class="ctp-step-num" :class="{ 'is-done': Boolean(configJson) }">
          <v-icon v-if="configJson" icon="mdi-check" size="13" />
          <template v-else>1</template>
        </span>
        <span>导入 <code>config.v2.json</code></span>
      </div>

      <div v-if="configJson" class="ctp-file-loaded">
        <div class="ctp-file-meta">
          <span class="ctp-file-icon">
            <v-icon icon="mdi-file-code-outline" size="20" />
          </span>
          <div class="ctp-file-info">
            <div class="ctp-file-name">{{ filename }}</div>
            <div class="ctp-file-sub">配置已解析，可修改下方账号与新密码</div>
          </div>
        </div>
        <v-btn
          variant="text"
          size="small"
          color="error"
          prepend-icon="mdi-close"
          @click="clearFile"
        >
          移除
        </v-btn>
      </div>

      <div
        v-else
        class="ctp-dropzone"
        :class="{ 'is-dragging': dragging }"
        role="button"
        tabindex="0"
        @click="fileInput?.click()"
        @keydown.enter.prevent="fileInput?.click()"
        @keydown.space.prevent="fileInput?.click()"
        @dragover.prevent="dragging = true"
        @dragleave.prevent="dragging = false"
        @drop.prevent="onDrop"
      >
        <input
          ref="fileInput"
          type="file"
          accept=".json,application/json"
          class="ctp-file-input"
          @change="onFileChange"
        />
        <span class="ctp-upload-badge">
          <v-icon icon="mdi-cloud-upload-outline" size="26" />
        </span>
        <div class="ctp-upload-title">
          拖放 <code>config.v2.json</code> 到此处，或 <em>点击选择文件</em>
        </div>
        <div class="ctp-upload-hint">支持 config.v2.json 与旧版 config.json，文件不会上传至任何服务器</div>
      </div>
    </div>

    <!-- 步骤 2：设置账号密码 -->
    <div class="ctp-section">
      <div class="ctp-step-label">
        <span class="ctp-step-num" :class="{ 'is-done': canDownload }">
          <v-icon v-if="canDownload" icon="mdi-check" size="13" />
          <template v-else>2</template>
        </span>
        <span>设置新的用户名与密码</span>
      </div>

      <div class="ctp-form-grid">
        <v-text-field
          v-model="config.login.username"
          label="用户名"
          placeholder="例如 admin"
          prepend-inner-icon="mdi-account-outline"
          variant="outlined"
          density="comfortable"
          rounded="lg"
          hide-details
        />
        <v-text-field
          v-model="config.login.password"
          label="新密码"
          placeholder="输入新的登录密码"
          :type="showPassword ? 'text' : 'password'"
          prepend-inner-icon="mdi-key-outline"
          :append-inner-icon="showPassword ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
          variant="outlined"
          density="comfortable"
          rounded="lg"
          hide-details
          @click:append-inner="showPassword = !showPassword"
        />
      </div>

      <div v-if="passwordPreviewHash" class="ctp-hash-preview">
        <span class="ctp-hash-label">MD5 摘要预览</span>
        <code class="ctp-hash-val">{{ passwordPreviewHash }}</code>
      </div>
    </div>

    <!-- 底部操作栏 -->
    <div class="ctp-footer">
      <div class="ctp-footer-hint">
        <v-icon
          :icon="canDownload ? 'mdi-check-circle-outline' : 'mdi-information-outline'"
          size="16"
          :class="{ 'is-ready': canDownload }"
        />
        <span>
          {{ canDownload ? '准备就绪，导出后替换原文件并重启 ANI-RSS 即可生效' : '请先导入配置文件并填写用户名与新密码' }}
        </span>
      </div>
      <v-btn
        color="primary"
        variant="flat"
        rounded="lg"
        prepend-icon="mdi-download"
        :disabled="!canDownload"
        @click="download"
      >
        下载修改后的 {{ filename || 'config.v2.json' }}
      </v-btn>
    </div>

    <v-snackbar v-model="snackbar.open" :color="snackbar.color" timeout="3200" location="top" rounded="pill">
      {{ snackbar.message }}
    </v-snackbar>
  </div>
</template>

<script setup>
import {computed, ref} from "vue"
import md5 from "md5"

const fileInput = ref(null)
const dragging = ref(false)
const showPassword = ref(false)
const configJson = ref("")
const filename = ref("")
const snackbar = ref({open: false, message: "", color: "error"})

const config = ref({
  login: {
    username: "admin",
    password: "",
  },
})

const canDownload = computed(() =>
  Boolean(configJson.value && config.value.login.username.trim() && config.value.login.password.trim())
)

const passwordPreviewHash = computed(() => {
  const pwd = config.value.login.password.trim()
  return pwd ? md5(pwd) : ""
})

const notify = (message, color = "error") => {
  snackbar.value = {open: true, message, color}
}

const clearFile = () => {
  configJson.value = ""
  filename.value = ""
}

const handleFile = async (rawFile) => {
  if (!rawFile) return
  if (['config.json', 'config.v2.json'].indexOf(rawFile.name) < 0) {
    notify('请上传 config.v2.json 或 config.json 文件')
    return
  }
  filename.value = rawFile.name
  try {
    const parsed = await readJSONFile(rawFile)
    if (!parsed || typeof parsed !== 'object' || !parsed.login) {
      notify('配置文件中缺少 login 字段，请检查文件是否正确')
      filename.value = ""
      return
    }
    configJson.value = parsed
    if (parsed.login.username) {
      config.value.login.username = parsed.login.username
    }
    notify(`已加载 ${rawFile.name}`, 'success')
  } catch (error) {
    filename.value = ""
    notify(typeof error === 'string' ? error : error.message)
  }
}

const onFileChange = (event) => {
  const file = event.target?.files?.[0]
  void handleFile(file)
  if (event.target) event.target.value = ""
}

const onDrop = (event) => {
  dragging.value = false
  const file = event.dataTransfer?.files?.[0]
  void handleFile(file)
}

const readJSONFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        resolve(JSON.parse(event.target.result))
      } catch (error) {
        reject(`JSON 解析失败: ${error.message}`)
      }
    }
    reader.onerror = () => reject("文件读取失败")
    reader.readAsText(file)
  })
}

const download = () => {
  const username = config.value.login.username.trim()
  const password = config.value.login.password.trim()

  if (!username || !password) {
    notify('请输入修改后的账号与密码')
    return
  }

  configJson.value.login.username = username
  configJson.value.login.password = md5(password)

  const textContent = JSON.stringify(configJson.value, null, 2)
  const blob = new Blob([textContent], {type: "application/json;charset=utf-8"})
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.style.display = "none"
  a.href = url
  a.download = filename.value
  document.body.appendChild(a)
  a.click()
  URL.revokeObjectURL(url)
  document.body.removeChild(a)
  notify(`已导出 ${filename.value}，替换原文件并重启 ANI-RSS 即可`, 'success')
}
</script>

<style scoped>
.ctp-card {
  margin: 1.5rem 0;
  border-radius: 16px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(18px) saturate(155%);
  -webkit-backdrop-filter: blur(18px) saturate(155%);
  box-shadow: var(--ani-shadow);
  overflow: hidden;
}

.ctp-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  padding: 1.25rem 1.4rem;
  border-bottom: 1px solid var(--ani-border);
}

.ctp-header-left {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  min-width: 0;
}

.ctp-icon-badge {
  flex: none;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border: 1px solid rgba(217, 78, 42, 0.24);
}

.ctp-title {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 720;
  line-height: 1.3;
  color: var(--vp-c-text-1);
}

.ctp-subtitle {
  margin: 0.2rem 0 0;
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
}

.ctp-privacy-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  height: 26px;
  padding: 0 0.7rem;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 600;
  color: #15803d;
  background: rgba(22, 163, 74, 0.12);
  border: 1px solid rgba(22, 163, 74, 0.24);
}

.ctp-section {
  padding: 1.2rem 1.4rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.ctp-section + .ctp-section {
  border-top: 1px solid var(--ani-border);
}

.ctp-step-label {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.88rem;
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.ctp-step-label code {
  padding: 0.1em 0.36em;
  border-radius: 5px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.82em;
  background: var(--ani-surface-subtle);
  border: 1px solid var(--ani-border);
}

.ctp-step-num {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border: 1px solid rgba(217, 78, 42, 0.26);
}

.ctp-step-num.is-done {
  color: #ffffff;
  background: #16a34a;
  border-color: #16a34a;
}

.ctp-dropzone {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 1.85rem 1.25rem;
  border-radius: 12px;
  border: 1.5px dashed var(--ani-border-strong);
  background: var(--ani-surface-subtle);
  cursor: pointer;
  text-align: center;
  transition: border-color 0.18s ease, background-color 0.18s ease, transform 0.18s ease;
}

.ctp-dropzone:hover,
.ctp-dropzone.is-dragging {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  transform: translateY(-1px);
}

.ctp-file-input {
  display: none;
}

.ctp-upload-badge {
  width: 48px;
  height: 48px;
  border-radius: 13px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--vp-c-brand-1);
  background: var(--ani-surface);
  border: 1px solid var(--ani-border);
  margin-bottom: 0.2rem;
}

.ctp-upload-title {
  font-size: 0.9rem;
  font-weight: 560;
  color: var(--vp-c-text-1);
}

.ctp-upload-title code {
  padding: 0.08em 0.34em;
  border-radius: 5px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.84em;
  background: var(--ani-surface);
  border: 1px solid var(--ani-border);
}

.ctp-upload-title em {
  font-style: normal;
  font-weight: 650;
  color: var(--vp-c-brand-1);
}

.ctp-upload-hint {
  font-size: 0.78rem;
  color: var(--vp-c-text-2);
}

.ctp-file-loaded {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  border: 1px solid rgba(22, 163, 74, 0.28);
  background: rgba(22, 163, 74, 0.08);
}

.ctp-file-meta {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
}

.ctp-file-icon {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #16a34a;
  background: rgba(22, 163, 74, 0.14);
}

.ctp-file-info {
  min-width: 0;
}

.ctp-file-name {
  font-family: var(--vp-font-family-mono);
  font-size: 0.88rem;
  font-weight: 650;
  color: var(--vp-c-text-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ctp-file-sub {
  font-size: 0.78rem;
  color: var(--vp-c-text-2);
}

.ctp-form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;
}

.ctp-hash-preview {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem;
  padding: 0.55rem 0.85rem;
  border-radius: 9px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-subtle);
  font-size: 0.76rem;
}

.ctp-hash-label {
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.ctp-hash-val {
  font-family: var(--vp-font-family-mono);
  font-size: 0.76rem;
  color: var(--vp-c-text-1);
  word-break: break-all;
}

.ctp-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  padding: 1rem 1.4rem;
  border-top: 1px solid var(--ani-border);
  background: var(--ani-surface-subtle);
}

.ctp-footer-hint {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
}

.ctp-footer-hint .is-ready {
  color: #16a34a;
}

@media (max-width: 640px) {
  .ctp-header,
  .ctp-section,
  .ctp-footer {
    padding-inline: 1rem;
  }

  .ctp-form-grid {
    grid-template-columns: 1fr;
  }

  .ctp-footer {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>

<style>
html.dark .ctp-card {
  background: rgba(255, 255, 255, 0.045);
  border-color: rgba(255, 255, 255, 0.1);
}

html.dark .ctp-dropzone,
html.dark .ctp-hash-preview,
html.dark .ctp-footer {
  background: rgba(10, 12, 18, 0.42);
  border-color: rgba(255, 255, 255, 0.09);
}

html.dark .ctp-privacy-pill {
  color: #4ade80;
  background: rgba(74, 222, 128, 0.14);
  border-color: rgba(74, 222, 128, 0.28);
}

html.dark .ctp-file-loaded {
  border-color: rgba(74, 222, 128, 0.28);
  background: rgba(74, 222, 128, 0.08);
}

html.dark .ctp-file-icon,
html.dark .ctp-footer-hint .is-ready {
  color: #4ade80;
}
</style>
