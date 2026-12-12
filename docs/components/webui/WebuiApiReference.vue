<template>
  <div class="war-wrap vp-raw">
    <div class="war-tabs" role="tablist" aria-label="WebUI 接口分类">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        role="tab"
        class="war-tab"
        :class="{ 'is-active': activeKey === tab.key }"
        :aria-selected="activeKey === tab.key"
        @click="activeKey = tab.key"
      >
        <span>{{ tab.label }}</span>
        <span v-if="tab.method" class="war-method">{{ tab.method }}</span>
      </button>
    </div>

    <div v-if="current" class="war-panel" role="tabpanel">
      <div class="war-head">
        <div>
          <div v-if="current.endpoint" class="war-endpoint">
            <span class="war-method-tag">POST</span>
            <code>{{ current.endpoint }}</code>
          </div>
          <h3>{{ current.title }}</h3>
          <p class="war-desc" v-html="current.desc" />
        </div>
      </div>

      <!-- 代码切换（JS / cURL 或单个代码块） -->
      <div v-if="current.snippets?.length" class="war-code-card">
        <div class="war-code-head">
          <div class="war-code-tabs">
            <button
              v-for="(snip, idx) in current.snippets"
              :key="snip.label"
              type="button"
              class="war-code-tab"
              :class="{ 'is-active': activeSnippetIdx === idx }"
              @click="activeSnippetIdx = idx"
            >
              {{ snip.label }}
            </button>
          </div>
          <button
            type="button"
            class="war-copy-btn"
            :class="{ 'is-copied': copiedKey === `${current.key}-${activeSnippetIdx}` }"
            @click="copyText(current.snippets[activeSnippetIdx].code, `${current.key}-${activeSnippetIdx}`)"
          >
            {{ copiedKey === `${current.key}-${activeSnippetIdx}` ? '已复制' : '复制' }}
          </button>
        </div>
        <pre class="war-pre"><code>{{ current.snippets[activeSnippetIdx]?.code }}</code></pre>
      </div>

      <!-- 键值字段列表 -->
      <div v-if="current.fields?.length" class="war-kv-block">
        <div v-if="current.fieldsTitle" class="war-block-title">{{ current.fieldsTitle }}</div>
        <div class="war-kv-list">
          <div class="war-kv-head">
            <span>{{ current.col1 || '字段' }}</span>
            <span>{{ current.col2 || '说明' }}</span>
          </div>
          <div v-for="row in current.fields" :key="row.name" class="war-kv-row">
            <div class="war-kv-key"><code>{{ row.name }}</code></div>
            <div class="war-kv-val" v-html="row.desc" />
          </div>
        </div>
      </div>

      <!-- 附加状态说明（如 getUpdate 边界情况） -->
      <div v-if="current.cases?.length" class="war-kv-block">
        <div class="war-block-title">需要区分的返回情况</div>
        <div class="war-kv-list">
          <div class="war-kv-head">
            <span>场景</span>
            <span>返回行为</span>
          </div>
          <div v-for="row in current.cases" :key="row.name" class="war-kv-row">
            <div class="war-kv-key is-plain">{{ row.name }}</div>
            <div class="war-kv-val" v-html="row.desc" />
          </div>
        </div>
      </div>

      <!-- 注意事项 -->
      <div v-if="current.notes?.length" class="war-notes">
        <div v-for="(note, idx) in current.notes" :key="idx" class="war-note" :class="note.tone ? `is-${note.tone}` : ''">
          <strong v-if="note.title">{{ note.title }}：</strong>
          <span v-html="note.text" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {computed, ref, watch} from 'vue'

const tabs = [
  {
    key: 'auth',
    label: '鉴权与封装',
    title: '登录协议、响应格式与请求封装',
    desc: '所有 <code>/api/webui/*</code> 接口均需鉴权。浏览器端通过 <code>POST /api/login</code>（密码传 32 位小写 MD5）获取 Token，后续请求头直接携带 <code>Authorization: &lt;Token&gt;</code>（<strong>不加 Bearer 前缀</strong>）；脚本也可使用 <code>api-key</code> 请求头。',
    snippets: [
      {
        label: '请求封装 (JS)',
        code: `const appBase = new URL('./', window.location.href)
const tokenKey = 'my-webui-token'

export async function api(path, { method = 'POST', body, auth = true } = {}) {
  const headers = new Headers()
  const token = sessionStorage.getItem(tokenKey)
  if (auth && token) headers.set('Authorization', token)

  let payload = body
  if (body !== undefined && !(body instanceof FormData)) {
    headers.set('Content-Type', 'application/json')
    payload = JSON.stringify(body)
  }

  const res = await fetch(new URL('api/' + path, appBase), { method, headers, body: payload })
  let result
  try {
    result = await res.json()
  } catch {
    throw new Error('接口未返回 JSON，HTTP ' + res.status)
  }

  if (res.status === 403 || result.code === 403) {
    sessionStorage.removeItem(tokenKey)
    window.dispatchEvent(new Event('ani-rss-login-required'))
  }
  if (!res.ok || result.code !== 200) {
    throw Object.assign(new Error(result.message || '请求失败'), { code: result.code })
  }
  return result
}`,
      },
      {
        label: '登录 (js-md5)',
        code: `import { md5 } from 'js-md5'

export async function login(username, plainPassword) {
  const result = await api('login', {
    auth: false,
    body: { username, password: md5(plainPassword) }
  })
  sessionStorage.setItem(tokenKey, result.data)
}`,
      },
    ],
    fieldsTitle: '统一 Result JSON 响应结构',
    fields: [
      {name: 'code', desc: '业务状态码，成功为 <code>200</code>；常见错误 <code>403</code> / <code>404</code> / <code>500</code>（HTTP 200 时仍需检查此字段）'},
      {name: 'message', desc: '面向用户展示的结果或错误说明'},
      {name: 'data', desc: '接口返回数据，无数据时可能省略'},
      {name: 't', desc: '服务端 Unix 毫秒时间戳'},
    ],
    notes: [
      {
        tone: 'tip',
        title: '鉴权失效处理',
        text: '监听 <code>ani-rss-login-required</code> 停止受保护接口的轮询并跳回登录页；勿将 API Key 写死在前端产物中。',
      },
    ],
  },
  {
    key: 'upload',
    label: '上传替换',
    method: 'POST',
    endpoint: '/api/webui/upload',
    title: '上传并替换第三方 WebUI',
    desc: '通过 <code>multipart/form-data</code> 提交字段名为 <code>file</code> 的完整 ZIP 包。成功后返回 <code>message: "WebUI 上传完成, 请刷新页面"</code>。',
    snippets: [
      {
        label: 'JavaScript',
        code: `async function uploadWebUI(file) {
  const form = new FormData()
  form.append('file', file)
  const result = await api('webui/upload', { body: form })
  window.location.reload()
  return result
}`,
      },
      {
        label: 'cURL',
        code: `curl --silent --show-error -X POST "\${ANI_RSS_URL}api/webui/upload" \\
  -H "api-key: \${ANI_RSS_API_KEY}" \\
  -F 'file=@./my-webui.zip'`,
      },
    ],
    notes: [
      {
        tone: 'warn',
        title: '覆盖行为与并发',
        text: '不要手动设置 <code>Content-Type</code>（让浏览器自动生成 boundary）。上传会直接删除旧 <code>webui/</code> 后解压新包，<strong>无失败回滚</strong>；操作期间应禁用其他维护按钮。',
      },
    ],
  },
  {
    key: 'getUpdate',
    label: '查询更新',
    method: 'POST',
    endpoint: '/api/webui/getUpdate',
    title: '检查 GitHub Release 最新版本',
    desc: '后端根据已安装的 <code>webui.json</code> 查询 GitHub <code>releases/latest</code>。查询当前版本可直接请求静态文件 <code>new URL(\'webui.json\', appBase)</code>。',
    snippets: [
      {
        label: 'JavaScript',
        code: `const { data: updateInfo } = await api('webui/getUpdate')
// 仅在 updateInfo.update === true 时允许点击「安装更新」`,
      },
      {
        label: '响应 data 示例',
        code: `{
  "latest": "1.2.4",
  "downloadUrl": "https://github.com/owner/repo/releases/download/v1.2.4/my-webui.zip",
  "update": true,
  "autoUpdate": true,
  "sha256": "<64 位 SHA-256 十六进制摘要>",
  "size": 1048576,
  "formatSize": "1 MiB",
  "markdownBody": "修复页面显示问题",
  "date": "2026-09-08 12:00:00"
}`,
      },
      {
        label: 'cURL',
        code: `curl --silent --show-error -X POST "\${ANI_RSS_URL}api/webui/getUpdate" \\
  -H "api-key: \${ANI_RSS_API_KEY}"`,
      },
    ],
    fieldsTitle: '响应 data 字段',
    fields: [
      {name: 'latest', desc: 'Release tag 去掉小写 <code>v</code> 后的版本号'},
      {name: 'update', desc: '存在匹配附件且版本高于当前版本时为 <code>true</code>'},
      {name: 'autoUpdate', desc: '仅表示前两段版本号相同（如 <code>1.2.x</code>），<strong>不是</strong>自动更新开关'},
      {name: 'sha256 / size / formatSize', desc: '附件 SHA-256（无前缀）、字节数与格式化大小'},
      {name: 'markdownBody / date', desc: '更新说明（渲染时禁用原始 HTML）与发布时间 <code>yyyy-MM-dd HH:mm:ss</code>'},
    ],
    cases: [
      {name: '未安装 webui.json', desc: '业务 <code>code: 500</code>，<code>message: "无 WebUI 更新"</code>'},
      {name: '已是最新版 / 404 / 缺附件', desc: '<code>code: 200</code> 且 <code>data.update: false</code>'},
      {name: '网络或摘要校验异常', desc: '返回错误，应展示失败原因，不要误报为“已是最新版”'},
    ],
  },
  {
    key: 'update',
    label: '安装更新',
    method: 'POST',
    endpoint: '/api/webui/update',
    title: '在线下载并安装最新 WebUI',
    desc: '无需请求体。后端会重新查询最新 Release，校验文件大小与 SHA-256 通过后替换 <code>webui/</code> 并返回 <code>"WebUI 更新完成, 请刷新页面"</code>。',
    snippets: [
      {
        label: 'JavaScript',
        code: `async function installWebUIUpdate() {
  const result = await api('webui/update')
  window.location.reload()
  return result
}`,
      },
      {
        label: 'cURL',
        code: `curl --silent --show-error -X POST "\${ANI_RSS_URL}api/webui/update" \\
  -H "api-key: \${ANI_RSS_API_KEY}"`,
      },
    ],
    notes: [
      {
        text: '此接口不支持指定版本或降级（需要降级请下载对应 ZIP 后走上传接口）；<code>autoUpdate: false</code> 不会阻止手动调用。',
      },
    ],
  },
  {
    key: 'delete',
    label: '恢复默认',
    method: 'POST',
    endpoint: '/api/webui/delete',
    title: '删除第三方 WebUI 并恢复内置界面',
    desc: '删除配置目录下的 <code>webui/</code>，后续请求自动回退到内置前端。不会影响订阅、下载文件或其他设置。',
    snippets: [
      {
        label: 'JavaScript',
        code: `async function restoreDefaultWebUI() {
  const result = await api('webui/delete')
  window.location.assign(appBase.href)
  return result
}`,
      },
      {
        label: 'cURL',
        code: `curl --silent --show-error -X POST "\${ANI_RSS_URL}api/webui/delete" \\
  -H "api-key: \${ANI_RSS_API_KEY}"`,
      },
    ],
    notes: [
      {
        tone: 'tip',
        title: '页面打不开时的应急恢复',
        text: '可直接通过上方 cURL 调用删除接口，或在服务器上移走配置目录内的 <code>webui</code> 文件夹后强制刷新浏览器（如用了 Service Worker 需清缓存）。',
      },
    ],
  },
]

const activeKey = ref('auth')
const activeSnippetIdx = ref(0)
const copiedKey = ref('')
let copyTimer = null

const current = computed(() => tabs.find((t) => t.key === activeKey.value) ?? tabs[0])

watch(activeKey, () => {
  activeSnippetIdx.value = 0
})

const copyText = async (text, key) => {
  try {
    await navigator.clipboard.writeText(text)
    copiedKey.value = key
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copiedKey.value = ''
    }, 1500)
  } catch {
    // 忽略剪贴板权限异常
  }
}
</script>

<style scoped>
.war-wrap {
  margin: 1rem 0 1.5rem;
}

.war-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  padding: 0.35rem;
  margin-bottom: 0.85rem;
  border-radius: 12px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.war-tab {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  height: 34px;
  padding: 0 0.85rem;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.15s ease, background-color 0.15s ease, border-color 0.15s ease;
}

.war-tab:hover {
  color: var(--vp-c-text-1);
  background: var(--ani-surface-subtle);
}

.war-tab.is-active {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border-color: rgba(217, 78, 42, 0.24);
}

.war-method {
  padding: 1px 5px;
  border-radius: 5px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.66rem;
  font-weight: 700;
  color: var(--vp-c-text-2);
  background: var(--ani-surface-subtle);
  border: 1px solid var(--ani-border);
}

.war-tab.is-active .war-method {
  color: var(--vp-c-brand-1);
  border-color: rgba(217, 78, 42, 0.24);
}

.war-panel {
  padding: var(--ani-doc-card-padding, 20px 22px);
  border-radius: var(--ani-doc-card-radius, 14px);
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(16px) saturate(150%);
  -webkit-backdrop-filter: blur(16px) saturate(150%);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.war-endpoint {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.45rem;
}

.war-method-tag {
  padding: 2px 7px;
  border-radius: 6px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: #ffffff;
  background: var(--vp-c-brand-1);
}

.war-endpoint code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.82rem;
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.war-head h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 720;
  color: var(--vp-c-text-1);
}

.war-desc {
  margin: 0.4rem 0 0;
  font-size: 0.87rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.war-panel :deep(code:not(.war-pre code)) {
  padding: 0.08em 0.36em;
  border-radius: 5px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.82em;
  background: var(--ani-surface-subtle);
  border: 1px solid var(--ani-border);
  color: var(--vp-c-text-1);
}

.war-code-card {
  border-radius: 11px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-subtle);
  overflow: hidden;
}

.war-code-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  height: 38px;
  padding: 0 0.75rem;
  border-bottom: 1px solid var(--ani-border);
}

.war-code-tabs {
  display: inline-flex;
  gap: 0.3rem;
}

.war-code-tab {
  height: 24px;
  padding: 0 0.58rem;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
}

.war-code-tab.is-active {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.war-copy-btn {
  height: 24px;
  padding: 0 0.58rem;
  border-radius: 6px;
  border: 1px solid var(--ani-border-strong);
  background: var(--ani-surface);
  color: var(--vp-c-text-2);
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
}

.war-copy-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.war-copy-btn.is-copied {
  border-color: #16a34a;
  color: #16a34a;
}

.war-pre {
  margin: 0;
  padding: 0.85rem 1rem;
  overflow-x: auto;
  font-family: var(--vp-font-family-mono);
  font-size: 0.79rem;
  line-height: 1.6;
  color: var(--vp-c-text-1);
}

.war-kv-block {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.war-block-title {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.war-kv-list {
  border-radius: 11px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-subtle);
  overflow: hidden;
}

.war-kv-head,
.war-kv-row {
  display: grid;
  grid-template-columns: minmax(140px, 30%) minmax(0, 1fr);
  gap: 1rem;
  padding: 0.62rem 0.95rem;
  border-bottom: 1px solid var(--ani-border);
}

.war-kv-head {
  padding-block: 0.5rem;
  font-size: 0.75rem;
  font-weight: 650;
  color: var(--vp-c-text-2);
  background: rgba(15, 23, 42, 0.03);
}

.war-kv-row {
  font-size: 0.84rem;
  line-height: 1.6;
  align-items: baseline;
}

.war-kv-row:last-child {
  border-bottom: none;
}

.war-kv-key.is-plain {
  font-weight: 620;
  color: var(--vp-c-text-1);
}

.war-kv-val {
  color: var(--vp-c-text-2);
}

.war-notes {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.war-note {
  padding: 0.68rem 0.9rem;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-subtle);
  font-size: 0.83rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.war-note strong {
  color: var(--vp-c-text-1);
}

.war-note.is-tip {
  border-color: rgba(217, 78, 42, 0.24);
  background: var(--vp-c-brand-soft);
}

.war-note.is-warn {
  border-color: rgba(234, 179, 8, 0.32);
  background: rgba(234, 179, 8, 0.09);
}

@media (max-width: 640px) {
  .war-panel {
    padding: 1rem;
  }

  .war-kv-head {
    display: none;
  }

  .war-kv-row {
    grid-template-columns: 1fr;
    gap: 0.2rem;
  }
}
</style>

<style>
html.dark .war-tabs,
html.dark .war-panel {
  background: var(--ani-doc-surface);
  border-color: var(--ani-doc-border);
}

html.dark .war-code-card,
html.dark .war-kv-list,
html.dark .war-note:not(.is-tip):not(.is-warn) {
  background: var(--ani-doc-surface-sub);
  border-color: var(--ani-doc-border);
}

html.dark .war-kv-head {
  background: rgba(255, 255, 255, 0.035);
}

html.dark .war-note.is-warn {
  border-color: rgba(250, 204, 21, 0.28);
  background: rgba(250, 204, 21, 0.08);
}
</style>
