<template>
  <div class="ae-wrap vp-raw">
    <!-- 参数与环境变量统一对照 -->
    <div class="ae-card">
      <div class="ae-card-head">
        <div class="ae-head-copy">
          <h3>启动参数与环境变量对照</h3>
          <p>两者等价，启动参数用于直接运行 JAR，环境变量用于 Docker / systemd；点击代码片段即可复制。</p>
        </div>
      </div>

      <div class="ae-grid-table">
        <div class="ae-row ae-row-head">
          <span>配置项</span>
          <span>启动参数 (CLI)</span>
          <span>环境变量 (ENV)</span>
          <span>默认值 / 示例</span>
        </div>
        <div v-for="item in items" :key="item.key" class="ae-row">
          <div class="ae-cell-title">
            <strong>{{ item.name }}</strong>
            <span>{{ item.desc }}</span>
          </div>
          <div class="ae-cell-code">
            <button
              type="button"
              class="ae-code-pill"
              :class="{ 'is-copied': copiedKey === `arg-${item.key}` }"
              :title="`复制 ${item.argExample}`"
              @click="copyText(item.argExample, `arg-${item.key}`)"
            >
              <code>{{ item.arg }}</code>
            </button>
          </div>
          <div class="ae-cell-code">
            <button
              type="button"
              class="ae-code-pill"
              :class="{ 'is-copied': copiedKey === `env-${item.key}` }"
              :title="`复制 ${item.env}=${item.example}`"
              @click="copyText(`${item.env}=${item.example}`, `env-${item.key}`)"
            >
              <code>{{ item.env }}</code>
            </button>
          </div>
          <div class="ae-cell-example">
            <code>{{ item.example }}</code>
          </div>
        </div>
      </div>
    </div>

    <!-- 快捷命令 / 环境变量生成器 -->
    <div class="ae-card">
      <div class="ae-card-head">
        <div class="ae-head-copy">
          <h3>快速生成配置片段</h3>
          <p>按需勾选开关并调整端口或目录，直接复制用于启动命令或 Docker Compose。</p>
        </div>
        <div class="ae-tabs" role="tablist" aria-label="生成格式">
          <button
            type="button"
            role="tab"
            class="ae-tab"
            :class="{ 'is-active': outputMode === 'cli' }"
            :aria-selected="outputMode === 'cli'"
            @click="outputMode = 'cli'"
          >
            CLI 启动命令
          </button>
          <button
            type="button"
            role="tab"
            class="ae-tab"
            :class="{ 'is-active': outputMode === 'env' }"
            :aria-selected="outputMode === 'env'"
            @click="outputMode = 'env'"
          >
            Docker 环境变量
          </button>
        </div>
      </div>

      <div class="ae-controls">
        <label class="ae-field">
          <span class="ae-label">配置目录</span>
          <input v-model.trim="form.config" type="text" class="ae-input" spellcheck="false" />
        </label>
        <label class="ae-field">
          <span class="ae-label">端口</span>
          <input v-model.trim="form.port" type="text" class="ae-input" spellcheck="false" />
        </label>
        <label class="ae-field">
          <span class="ae-label">绑定 IP</span>
          <input v-model.trim="form.address" type="text" class="ae-input" spellcheck="false" />
        </label>
        <div class="ae-switches">
          <button
            type="button"
            class="ae-switch"
            :class="{ 'is-on': form.swagger }"
            :aria-pressed="form.swagger"
            @click="form.swagger = !form.swagger"
          >
            <span class="ae-dot" />
            <span>Swagger</span>
          </button>
          <button
            type="button"
            class="ae-switch"
            :class="{ 'is-on': form.mcp }"
            :aria-pressed="form.mcp"
            @click="form.mcp = !form.mcp"
          >
            <span class="ae-dot" />
            <span>MCP</span>
          </button>
        </div>
      </div>

      <div v-show="outputMode === 'cli'" class="ae-cmd-box">
        <div class="ae-cmd-bar">
          <span class="ae-cmd-lang">bash</span>
          <button
            type="button"
            class="ae-copy-btn"
            :class="{ 'is-copied': copiedKey === 'cli-out' }"
            @click="copyText(cliCommand, 'cli-out')"
          >
            {{ copiedKey === 'cli-out' ? '已复制' : '复制命令' }}
          </button>
        </div>
        <pre class="ae-code"><code>{{ cliCommand }}</code></pre>
      </div>

      <div v-show="outputMode === 'env'" class="ae-cmd-box">
        <div class="ae-cmd-bar">
          <span class="ae-cmd-lang">docker-compose.yml (environment)</span>
          <button
            type="button"
            class="ae-copy-btn"
            :class="{ 'is-copied': copiedKey === 'env-out' }"
            @click="copyText(envSnippet, 'env-out')"
          >
            {{ copiedKey === 'env-out' ? '已复制' : '复制片段' }}
          </button>
        </div>
        <pre class="ae-code"><code>{{ envSnippet }}</code></pre>
      </div>
    </div>

    <!-- Swagger 与 MCP 接入卡 -->
    <div class="ae-feature-grid">
      <div class="ae-feature-card">
        <div class="ae-feature-head">
          <v-icon icon="mdi-api" size="20" class="ae-feature-icon" />
          <h3>Swagger 接口文档</h3>
        </div>
        <p class="ae-feature-desc">用于在线查看与调试 ANI-RSS 后端 HTTP 接口，默认关闭。</p>
        <div class="ae-kv-list">
          <div class="ae-kv-row">
            <span class="ae-kv-k">启用方式</span>
            <span class="ae-kv-v"><code>SWAGGER_ENABLED=true</code> 或 <code>--swagger-enabled=true</code></span>
          </div>
          <div class="ae-kv-row">
            <span class="ae-kv-k">访问路径</span>
            <span class="ae-kv-v ae-kv-flex">
              <code>/swagger-ui/index.html</code>
              <button
                type="button"
                class="ae-mini-copy"
                :class="{ 'is-copied': copiedKey === 'swagger-url' }"
                @click="copyText('/swagger-ui/index.html', 'swagger-url')"
              >
                {{ copiedKey === 'swagger-url' ? '已复制' : '复制' }}
              </button>
            </span>
          </div>
        </div>
      </div>

      <div id="mcp" class="ae-feature-card">
        <div class="ae-feature-head">
          <v-icon icon="mdi-robot-outline" size="20" class="ae-feature-icon" />
          <h3>MCP 接入方式</h3>
        </div>
        <p class="ae-feature-desc">开启后可由 AI 客户端直接管理追番订阅，完整工具与流程见 <a href="/mcp">MCP 工具文档 →</a></p>
        <div class="ae-kv-list">
          <div class="ae-kv-row">
            <span class="ae-kv-k">启用方式</span>
            <span class="ae-kv-v"><code>MCP_ENABLED=true</code> 或 <code>--mcp-enabled=true</code></span>
          </div>
          <div class="ae-kv-row">
            <span class="ae-kv-k">协议与端点</span>
            <span class="ae-kv-v ae-kv-flex">
              <span><code>streamable</code> · <code>/api/mcp</code></span>
              <button
                type="button"
                class="ae-mini-copy"
                :class="{ 'is-copied': copiedKey === 'mcp-url' }"
                @click="copyText('/api/mcp', 'mcp-url')"
              >
                {{ copiedKey === 'mcp-url' ? '已复制' : '复制' }}
              </button>
            </span>
          </div>
          <div class="ae-kv-row">
            <span class="ae-kv-k">鉴权 Header</span>
            <span class="ae-kv-v"><code>api-key: &lt;你的 API Key&gt;</code></span>
          </div>
          <div class="ae-kv-row">
            <span class="ae-kv-k">建议超时</span>
            <span class="ae-kv-v">请求超时 <code>30 秒</code> · 执行超时 <code>300 秒</code></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {computed, reactive, ref} from 'vue'

const items = [
  {
    key: 'config',
    name: '配置目录',
    desc: '设置与数据存放位置',
    arg: '--config',
    argExample: '--config=/Users/wushuo/ani-rss',
    env: 'CONFIG',
    example: '/Users/wushuo/ani-rss',
  },
  {
    key: 'port',
    name: '服务端口',
    desc: 'Web UI 与 API 监听端口',
    arg: '--server.port',
    argExample: '--server.port=7789',
    env: 'SERVER_PORT',
    example: '7789',
  },
  {
    key: 'address',
    name: 'IP 绑定',
    desc: '改 127.0.0.1 可仅限本机',
    arg: '--server.address',
    argExample: '--server.address=0.0.0.0',
    env: 'SERVER_ADDRESS',
    example: '0.0.0.0',
  },
  {
    key: 'swagger',
    name: 'Swagger',
    desc: '在线 HTTP 接口文档',
    arg: '--swagger-enabled',
    argExample: '--swagger-enabled=true',
    env: 'SWAGGER_ENABLED',
    example: 'false',
  },
  {
    key: 'mcp',
    name: 'MCP',
    desc: 'AI 客户端 MCP 服务',
    arg: '--mcp-enabled',
    argExample: '--mcp-enabled=true',
    env: 'MCP_ENABLED',
    example: 'false',
  },
]

const outputMode = ref('cli')
const copiedKey = ref('')
let timer = null

const form = reactive({
  config: '/config',
  port: '7789',
  address: '0.0.0.0',
  swagger: false,
  mcp: false,
})

const cliCommand = computed(() => {
  const args = [
    `--config=${form.config || '/config'}`,
    `--server.port=${form.port || '7789'}`,
    `--server.address=${form.address || '0.0.0.0'}`,
  ]
  if (form.swagger) args.push('--swagger-enabled=true')
  if (form.mcp) args.push('--mcp-enabled=true')
  return `java -jar ani-rss.jar \\\n  ${args.join(' \\\n  ')}`
})

const envSnippet = computed(() => {
  const lines = [
    `- CONFIG=${form.config || '/config'}`,
    `- SERVER_PORT=${form.port || '7789'}`,
    `- SERVER_ADDRESS=${form.address || '0.0.0.0'}`,
    `- SWAGGER_ENABLED=${form.swagger}`,
    `- MCP_ENABLED=${form.mcp}`,
  ]
  return `environment:\n  ${lines.join('\n  ')}`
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
.ae-wrap {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 1rem 0 1.5rem;
}

.ae-card,
.ae-feature-card {
  padding: var(--ani-doc-card-padding, 20px 22px);
  border-radius: var(--ani-doc-card-radius, 14px);
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.ae-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.9rem;
  flex-wrap: wrap;
  margin-bottom: 0.9rem;
}

.ae-head-copy h3 {
  margin: 0 0 0.25rem;
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.ae-head-copy p {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.ae-grid-table {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  overflow: hidden;
}

.ae-row {
  display: grid;
  grid-template-columns: 1.25fr 1.15fr 1.05fr 1.15fr;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0.85rem;
  border-bottom: 1px solid var(--ani-border);
  font-size: 0.84rem;
}

.ae-row:last-child {
  border-bottom: none;
}

.ae-row-head {
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--vp-c-text-2);
  background: var(--ani-code-bg);
  padding: 0.5rem 0.85rem;
}

.ae-cell-title {
  display: flex;
  flex-direction: column;
  gap: 0.12rem;
  min-width: 0;
}

.ae-cell-title strong {
  font-size: 0.86rem;
  color: var(--vp-c-text-1);
}

.ae-cell-title span {
  font-size: 0.76rem;
  color: var(--vp-c-text-2);
}

.ae-code-pill {
  display: inline-flex;
  align-items: center;
  padding: 0.2rem 0.48rem;
  border-radius: 6px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.ae-code-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.ae-code-pill.is-copied {
  border-color: #22c55e;
  color: #16a34a;
}

.ae-cell-example {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
}

.ae-tabs {
  display: inline-flex;
  gap: 0.25rem;
  padding: 0.22rem;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
}

.ae-tab {
  height: 30px;
  padding: 0 0.75rem;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.16s ease, color 0.16s ease;
}

.ae-tab:hover {
  color: var(--vp-c-text-1);
}

.ae-tab.is-active {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.ae-controls {
  display: grid;
  grid-template-columns: 1.4fr 0.7fr 0.9fr auto;
  align-items: end;
  gap: 0.7rem;
  margin-bottom: 0.85rem;
}

.ae-field {
  display: flex;
  flex-direction: column;
  gap: 0.28rem;
  min-width: 0;
}

.ae-label {
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.ae-input {
  height: 34px;
  padding: 0 0.65rem;
  border-radius: 8px;
  border: 1px solid var(--ani-border);
  background: var(--ani-code-bg);
  color: var(--vp-c-text-1);
  font-size: 0.82rem;
  font-family: var(--vp-font-family-mono);
  outline: none;
}

.ae-input:focus {
  border-color: var(--vp-c-brand-1);
}

.ae-switches {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.ae-switch {
  height: 34px;
  padding: 0 0.7rem;
  border-radius: 8px;
  border: 1px solid var(--ani-border);
  background: var(--ani-code-bg);
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.ae-switch.is-on {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.ae-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--vp-c-text-3);
}

.ae-switch.is-on .ae-dot {
  background: #22c55e;
}

.ae-cmd-box {
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-code-bg);
  overflow: hidden;
}

.ae-cmd-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 0.45rem 0.75rem;
  border-bottom: 1px solid var(--ani-border);
}

.ae-cmd-lang {
  font-size: 0.76rem;
  font-weight: 600;
  font-family: var(--vp-font-family-mono);
  color: var(--vp-c-text-2);
}

.ae-copy-btn,
.ae-mini-copy {
  height: 24px;
  padding: 0 0.6rem;
  border-radius: 6px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  color: var(--vp-c-text-2);
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.ae-copy-btn:hover,
.ae-mini-copy:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.ae-copy-btn.is-copied,
.ae-mini-copy.is-copied {
  border-color: #22c55e;
  color: #16a34a;
}

.ae-code {
  margin: 0;
  padding: 0.8rem 0.9rem;
  overflow-x: auto;
  font-family: var(--vp-font-family-mono);
  font-size: 0.81rem;
  line-height: 1.55;
  color: var(--vp-c-text-1);
}

.ae-feature-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem;
}

.ae-feature-head {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.35rem;
}

.ae-feature-head h3 {
  margin: 0;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.ae-feature-icon {
  color: var(--vp-c-brand-1);
}

.ae-feature-desc {
  margin: 0 0 0.8rem;
  font-size: 0.83rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.ae-feature-desc a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 600;
}

.ae-feature-desc a:hover {
  text-decoration: underline;
}

.ae-kv-list {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  overflow: hidden;
}

.ae-kv-row {
  display: grid;
  grid-template-columns: 88px minmax(0, 1fr);
  gap: 0.65rem;
  padding: 0.55rem 0.78rem;
  font-size: 0.82rem;
  line-height: 1.5;
  border-bottom: 1px solid var(--ani-border);
}

.ae-kv-row:last-child {
  border-bottom: none;
}

.ae-kv-k {
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.ae-kv-v {
  color: var(--vp-c-text-2);
  word-break: break-word;
}

.ae-kv-flex {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.ae-wrap code:not(.ae-code code):not(.ae-code-pill code) {
  font-family: var(--vp-font-family-mono);
  font-size: 0.82em;
  padding: 0.1rem 0.34rem;
  border-radius: 5px;
  background: var(--ani-inline-code-bg);
  color: var(--vp-c-text-1);
}

@media (max-width: 780px) {
  .ae-row-head {
    display: none;
  }

  .ae-row {
    grid-template-columns: 1fr;
    gap: 0.4rem;
  }

  .ae-controls,
  .ae-feature-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
.ae-wrap {
  --ani-border: rgba(15, 23, 42, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.68);
  --ani-surface-muted: rgba(15, 23, 42, 0.032);
  --ani-code-bg: rgba(15, 23, 42, 0.04);
  --ani-inline-code-bg: rgba(15, 23, 42, 0.065);
}

html.dark .ae-wrap {
  --ani-border: rgba(255, 255, 255, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.055);
  --ani-surface-muted: rgba(10, 12, 18, 0.36);
  --ani-code-bg: rgba(10, 12, 18, 0.48);
  --ani-inline-code-bg: rgba(255, 255, 255, 0.08);
}

html.dark .ae-wrap .ae-code-pill.is-copied,
html.dark .ae-wrap .ae-copy-btn.is-copied,
html.dark .ae-wrap .ae-mini-copy.is-copied {
  color: #4ade80;
}
</style>
