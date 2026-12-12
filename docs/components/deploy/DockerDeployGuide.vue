<template>
  <div class="dk-wrap vp-raw">
    <!-- 镜像版本选择 -->
    <div class="dk-image-grid">
      <button
        v-for="img in images"
        :key="img.tag"
        type="button"
        class="dk-image-card"
        :class="{ 'is-active': selectedTag === img.tag }"
        @click="selectedTag = img.tag"
      >
        <div class="dk-image-top">
          <code class="dk-image-name">wushuo894/ani-rss:{{ img.tag }}</code>
          <span class="dk-badge" :class="img.badgeClass">{{ img.badge }}</span>
        </div>
        <p class="dk-image-desc">{{ img.desc }}</p>
        <div class="dk-image-meta">
          <span>{{ img.arch }}</span>
          <span>·</span>
          <span>{{ img.base }}</span>
          <span>·</span>
          <span>{{ img.jdk }}</span>
        </div>
      </button>
    </div>

    <!-- 交互式配置生成器 -->
    <div class="dk-card">
      <div class="dk-card-head">
        <div class="dk-head-copy">
          <h3>部署配置生成</h3>
          <p>按你的宿主机目录微调参数，自动生成 <code>docker-compose.yml</code> 与 <code>docker run</code> 命令。</p>
        </div>
        <div class="dk-tabs" role="tablist" aria-label="Docker 配置格式">
          <button
            type="button"
            role="tab"
            class="dk-tab"
            :class="{ 'is-active': activeMode === 'compose' }"
            :aria-selected="activeMode === 'compose'"
            @click="activeMode = 'compose'"
          >
            docker-compose.yml
          </button>
          <button
            type="button"
            role="tab"
            class="dk-tab"
            :class="{ 'is-active': activeMode === 'run' }"
            :aria-selected="activeMode === 'run'"
            @click="activeMode = 'run'"
          >
            docker run
          </button>
        </div>
      </div>

      <!-- 参数表单 -->
      <div class="dk-form-grid">
        <label class="dk-field">
          <span class="dk-label">宿主机配置目录</span>
          <input v-model.trim="form.configDir" type="text" class="dk-input" spellcheck="false" />
        </label>
        <label class="dk-field">
          <span class="dk-label">宿主机媒体目录（映射为 /Media）</span>
          <input v-model.trim="form.mediaDir" type="text" class="dk-input" spellcheck="false" />
        </label>
        <label class="dk-field">
          <span class="dk-label">ANI-RSS 端口</span>
          <input v-model.trim="form.port" type="text" class="dk-input" spellcheck="false" />
        </label>
        <label class="dk-field dk-toggle-field">
          <span class="dk-label">附带 qBittorrent 服务</span>
          <button
            type="button"
            class="dk-toggle"
            :class="{ 'is-on': form.withQb }"
            :aria-pressed="form.withQb"
            @click="form.withQb = !form.withQb"
          >
            <span class="dk-toggle-dot" />
            <span>{{ form.withQb ? '已包含（端口 8080）' : '仅 ANI-RSS' }}</span>
          </button>
        </label>
      </div>

      <!-- compose 输出 -->
      <div v-show="activeMode === 'compose'" class="dk-code-box">
        <div class="dk-code-bar">
          <span class="dk-code-title">docker-compose.yml</span>
          <div class="dk-code-actions">
            <button
              type="button"
              class="dk-btn"
              :class="{ 'is-copied': copiedKey === 'compose' }"
              @click="copyText(composeYaml, 'compose')"
            >
              {{ copiedKey === 'compose' ? '已复制' : '复制配置' }}
            </button>
            <button type="button" class="dk-btn is-primary" @click="downloadCompose">
              下载文件
            </button>
          </div>
        </div>
        <pre class="dk-code"><code>{{ composeYaml }}</code></pre>
      </div>

      <!-- docker run 输出 -->
      <div v-show="activeMode === 'run'" class="dk-code-box">
        <div class="dk-code-bar">
          <span class="dk-code-title">bash</span>
          <div class="dk-code-actions">
            <button
              type="button"
              class="dk-btn"
              :class="{ 'is-copied': copiedKey === 'run' }"
              @click="copyText(dockerRunCmd, 'run')"
            >
              {{ copiedKey === 'run' ? '已复制' : '复制命令' }}
            </button>
          </div>
        </div>
        <pre class="dk-code"><code>{{ dockerRunCmd }}</code></pre>
      </div>

      <!-- 启动与默认账号条 -->
      <div class="dk-quick-row">
        <div class="dk-quick-item">
          <span class="dk-quick-k">启动容器</span>
          <code class="dk-quick-code">docker compose up -d</code>
          <button
            type="button"
            class="dk-mini-copy"
            :class="{ 'is-copied': copiedKey === 'up' }"
            @click="copyText('docker compose up -d', 'up')"
          >
            {{ copiedKey === 'up' ? '已复制' : '复制' }}
          </button>
        </div>
        <div class="dk-quick-item">
          <span class="dk-quick-k">默认账号</span>
          <span class="dk-quick-v"><code>admin</code> / <code>admin</code>（端口 <code>{{ form.port || '7789' }}</code>）</span>
        </div>
      </div>
    </div>

    <!-- 关键提示 -->
    <div class="dk-alert">
      <strong>挂载路径必须一致：</strong>ANI-RSS 与下载器必须使用<strong>相同的容器内路径</strong>（如 <code>/Media</code>）挂载同一宿主机媒体目录，否则重命名、跳过与刮削会异常。
    </div>

    <!-- 下载器对接速查 -->
    <div class="dk-card">
      <div class="dk-card-head">
        <div class="dk-head-copy">
          <h3>下载器接入参数速查</h3>
          <p>按上述配置启动后，前往 <a href="/config/download/">下载设置</a> 填入以下参数（qBittorrent 初始密码请在容器日志中查看）。</p>
        </div>
      </div>

      <div class="dk-kv-list">
        <div class="dk-kv-row">
          <span class="dk-kv-k">下载工具</span>
          <span class="dk-kv-v"><code>qBittorrent</code>（地址填 <code>http://&lt;宿主机IP&gt;:8080</code>，用户名 <code>admin</code>）</span>
        </div>
        <div class="dk-kv-row">
          <span class="dk-kv-k">番剧保存位置</span>
          <span class="dk-kv-v dk-kv-flex">
            <code>/Media/番剧/${title}/Season ${season}</code>
            <button
              type="button"
              class="dk-mini-copy"
              :class="{ 'is-copied': copiedKey === 'tv' }"
              @click="copyText('/Media/番剧/${title}/Season ${season}', 'tv')"
            >
              {{ copiedKey === 'tv' ? '已复制' : '复制' }}
            </button>
          </span>
        </div>
        <div class="dk-kv-row">
          <span class="dk-kv-k">剧场版位置</span>
          <span class="dk-kv-v dk-kv-flex">
            <code>/Media/剧场版/${title}</code>
            <button
              type="button"
              class="dk-mini-copy"
              :class="{ 'is-copied': copiedKey === 'ova' }"
              @click="copyText('/Media/剧场版/${title}', 'ova')"
            >
              {{ copiedKey === 'ova' ? '已复制' : '复制' }}
            </button>
          </span>
        </div>
        <div class="dk-kv-row">
          <span class="dk-kv-k">跳过登录提示</span>
          <span class="dk-kv-v">容器环境下配置「本机跳过身份验证」时，请以登录日志中记录的实际客户端 IP 为准。</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {computed, reactive, ref} from 'vue'

const images = [
  {
    tag: 'latest',
    badge: '推荐 · 体积更小',
    badgeClass: 'is-rec',
    desc: '基于 Alpine 与 Eclipse Temurin JDK，镜像体积更小，适合大多数 NAS 与服务器。',
    arch: 'amd64 / arm64',
    base: 'alpine:latest',
    jdk: 'Eclipse Temurin',
  },
  {
    tag: 'openj9',
    badge: '低内存占用',
    badgeClass: 'is-alt',
    desc: '基于 Ubuntu 与 IBM Semeru OpenJ9，运行时内存占用更低，适合小内存设备。',
    arch: 'amd64 / arm64',
    base: 'ubuntu:noble',
    jdk: 'IBM Semeru',
  },
]

const selectedTag = ref('latest')
const activeMode = ref('compose')
const copiedKey = ref('')
let timer = null

const form = reactive({
  configDir: '/volume1/docker/ani-rss/config',
  mediaDir: '/volume2/wushuo/Media',
  port: '7789',
  withQb: true,
})

const composeYaml = computed(() => {
  const cfg = form.configDir || '/volume1/docker/ani-rss/config'
  const media = form.mediaDir || '/volume2/wushuo/Media'
  const port = form.port || '7789'

  let out = `services:
  ani-rss:
    image: wushuo894/ani-rss:${selectedTag.value}
    container_name: ani-rss
    environment:
      - PUID=0
      - PGID=0
      - UMASK=022
      - SERVER_PORT=${port}
      - CONFIG=/config
      - TZ=Asia/Shanghai
      - JAVA_OPTS=-Xms64m -Xmx512m -Xss256k -XX:+UseG1GC
    volumes:
      - ${cfg}:/config
      - ${media}:/Media # 番剧挂载路径，须与下载器一致
    restart: always
    network_mode: host`

  if (form.withQb) {
    out += `

  qBittorrent:
    image: linuxserver/qbittorrent:latest
    container_name: qBittorrent
    environment:
      - PUID=0
      - PGID=0
      - WEBUI_PORT=8080
      - TZ=Asia/Shanghai
    volumes:
      - /volume1/docker/qBittorrent/config:/config
      - /volume2/wushuo/downloads:/downloads
      - ${media}:/Media # 番剧挂载路径，须与 ani-rss 一致
    restart: always
    network_mode: host`
  }

  return out
})

const dockerRunCmd = computed(() => {
  const cfg = form.configDir || '/volume1/docker/ani-rss/config'
  const media = form.mediaDir || '/volume2/wushuo/Media'
  const port = form.port || '7789'

  let out = `# ani-rss
docker run -d \\
  --name ani-rss \\
  -v ${cfg}:/config \\
  -v ${media}:/Media \\
  -e PUID=0 -e PGID=0 -e UMASK=022 \\
  -e SERVER_PORT=${port} \\
  -e CONFIG=/config \\
  -e TZ=Asia/Shanghai \\
  -e JAVA_OPTS="-Xms64m -Xmx512m -Xss256k -XX:+UseG1GC" \\
  --network host \\
  --restart always \\
  wushuo894/ani-rss:${selectedTag.value}`

  if (form.withQb) {
    out += `

# qBittorrent
docker run -d \\
  --name qBittorrent \\
  -v /volume1/docker/qBittorrent/config:/config \\
  -v /volume2/wushuo/downloads:/downloads \\
  -v ${media}:/Media \\
  -e PUID=0 -e PGID=0 \\
  -e WEBUI_PORT=8080 \\
  -e TZ=Asia/Shanghai \\
  --network host \\
  --restart always \\
  linuxserver/qbittorrent:latest`
  }

  return out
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

const downloadCompose = () => {
  const blob = new Blob([`${composeYaml.value}\n`], {type: 'text/yaml;charset=utf-8'})
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'docker-compose.yml'
  a.click()
  URL.revokeObjectURL(url)
}
</script>

<style scoped>
.dk-wrap {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 1.1rem 0 1.4rem;
}

.dk-image-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;
}

.dk-image-card {
  text-align: left;
  padding: 1rem 1.1rem;
  border-radius: 13px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(12px) saturate(140%);
  -webkit-backdrop-filter: blur(12px) saturate(140%);
  cursor: pointer;
  transition: border-color 0.16s ease, background 0.16s ease;
}

.dk-image-card:hover {
  border-color: var(--vp-c-brand-1);
}

.dk-image-card.is-active {
  border-color: var(--vp-c-brand-1);
  background: var(--ani-active-bg);
}

.dk-image-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 0.45rem;
}

.dk-image-name {
  font-family: var(--vp-font-family-mono);
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.dk-badge {
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.12rem 0.48rem;
  border-radius: 999px;
}

.dk-badge.is-rec {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.dk-badge.is-alt {
  color: var(--vp-c-text-2);
  background: var(--ani-inline-code-bg);
}

.dk-image-desc {
  margin: 0 0 0.5rem;
  font-size: 0.82rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.dk-image-meta {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  flex-wrap: wrap;
  font-size: 0.75rem;
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
}

.dk-card {
  padding: var(--ani-doc-card-padding, 20px 22px);
  border-radius: var(--ani-doc-card-radius, 14px);
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.dk-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.9rem;
  flex-wrap: wrap;
  margin-bottom: 0.9rem;
}

.dk-head-copy h3 {
  margin: 0 0 0.25rem;
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.dk-head-copy p {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.dk-head-copy a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 500;
}

.dk-head-copy a:hover {
  text-decoration: underline;
}

.dk-tabs {
  display: inline-flex;
  gap: 0.25rem;
  padding: 0.22rem;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
}

.dk-tab {
  height: 30px;
  padding: 0 0.75rem;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
  font-weight: 600;
  font-family: var(--vp-font-family-mono);
  cursor: pointer;
  transition: background 0.16s ease, color 0.16s ease;
}

.dk-tab:hover {
  color: var(--vp-c-text-1);
}

.dk-tab.is-active {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.dk-form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  margin-bottom: 0.9rem;
}

.dk-field {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.dk-label {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.dk-input {
  height: 34px;
  padding: 0 0.7rem;
  border-radius: 8px;
  border: 1px solid var(--ani-border);
  background: var(--ani-code-bg);
  color: var(--vp-c-text-1);
  font-size: 0.82rem;
  font-family: var(--vp-font-family-mono);
  outline: none;
  transition: border-color 0.15s ease;
}

.dk-input:focus {
  border-color: var(--vp-c-brand-1);
}

.dk-toggle {
  height: 34px;
  padding: 0 0.7rem;
  border-radius: 8px;
  border: 1px solid var(--ani-border);
  background: var(--ani-code-bg);
  color: var(--vp-c-text-2);
  font-size: 0.82rem;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  transition: border-color 0.16s ease, color 0.16s ease;
}

.dk-toggle.is-on {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.dk-toggle-dot {
  width: 9px;
  height: 9px;
  border-radius: 999px;
  background: var(--vp-c-text-3);
}

.dk-toggle.is-on .dk-toggle-dot {
  background: #22c55e;
}

.dk-code-box {
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-code-bg);
  overflow: hidden;
  margin-bottom: 0.85rem;
}

.dk-code-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 0.45rem 0.75rem;
  border-bottom: 1px solid var(--ani-border);
}

.dk-code-title {
  font-size: 0.78rem;
  font-weight: 600;
  font-family: var(--vp-font-family-mono);
  color: var(--vp-c-text-2);
}

.dk-code-actions {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.dk-btn,
.dk-mini-copy {
  height: 24px;
  padding: 0 0.6rem;
  border-radius: 6px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  color: var(--vp-c-text-2);
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.16s ease, color 0.16s ease;
}

.dk-btn:hover,
.dk-mini-copy:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.dk-btn.is-primary {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-1);
  color: #fff;
}

.dk-btn.is-primary:hover {
  opacity: 0.9;
  color: #fff;
}

.dk-btn.is-copied,
.dk-mini-copy.is-copied {
  border-color: #22c55e;
  color: #16a34a;
}

.dk-code {
  margin: 0;
  padding: 0.85rem 0.95rem;
  max-height: 360px;
  overflow: auto;
  font-family: var(--vp-font-family-mono);
  font-size: 0.8rem;
  line-height: 1.55;
  color: var(--vp-c-text-1);
}

.dk-quick-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

.dk-quick-item {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  flex-wrap: wrap;
  padding: 0.55rem 0.75rem;
  border-radius: 9px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  font-size: 0.82rem;
}

.dk-quick-k {
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.dk-quick-v {
  color: var(--vp-c-text-2);
}

.dk-quick-code {
  flex: 1;
  min-width: 0;
  font-family: var(--vp-font-family-mono);
  font-size: 0.8rem;
  color: var(--vp-c-text-1);
}

.dk-alert {
  padding: 0.75rem 1rem;
  border-radius: 12px;
  border: 1px solid rgba(245, 158, 11, 0.35);
  background: rgba(245, 158, 11, 0.09);
  font-size: 0.84rem;
  line-height: 1.55;
  color: var(--vp-c-text-1);
}

.dk-kv-list {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  overflow: hidden;
}

.dk-kv-row {
  display: grid;
  grid-template-columns: 108px minmax(0, 1fr);
  gap: 0.75rem;
  padding: 0.6rem 0.85rem;
  font-size: 0.84rem;
  line-height: 1.55;
  border-bottom: 1px solid var(--ani-border);
}

.dk-kv-row:last-child {
  border-bottom: none;
}

.dk-kv-k {
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.dk-kv-v {
  color: var(--vp-c-text-2);
  word-break: break-word;
}

.dk-kv-flex {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.dk-wrap code:not(.dk-code code):not(.dk-image-name):not(.dk-quick-code) {
  font-family: var(--vp-font-family-mono);
  font-size: 0.82em;
  padding: 0.12rem 0.35rem;
  border-radius: 5px;
  background: var(--ani-inline-code-bg);
  color: var(--vp-c-text-1);
}

@media (max-width: 720px) {
  .dk-image-grid,
  .dk-form-grid,
  .dk-quick-row {
    grid-template-columns: 1fr;
  }

  .dk-kv-row {
    grid-template-columns: 1fr;
    gap: 0.25rem;
  }
}
</style>

<style>
.dk-wrap {
  --ani-border: rgba(15, 23, 42, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.68);
  --ani-surface-muted: rgba(15, 23, 42, 0.032);
  --ani-code-bg: rgba(15, 23, 42, 0.04);
  --ani-inline-code-bg: rgba(15, 23, 42, 0.065);
  --ani-active-bg: rgba(234, 108, 60, 0.08);
}

html.dark .dk-wrap {
  --ani-border: rgba(255, 255, 255, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.055);
  --ani-surface-muted: rgba(10, 12, 18, 0.36);
  --ani-code-bg: rgba(10, 12, 18, 0.48);
  --ani-inline-code-bg: rgba(255, 255, 255, 0.08);
  --ani-active-bg: rgba(242, 122, 77, 0.12);
}

html.dark .dk-wrap .dk-btn.is-copied,
html.dark .dk-wrap .dk-mini-copy.is-copied {
  color: #4ade80;
}
</style>
