<template>
  <div class="dd-wrap vp-raw">
    <!-- 平台选择与一键安装 -->
    <div class="dd-card">
      <div class="dd-card-head">
        <div class="dd-head-copy">
          <h3>选择系统安装</h3>
          <p>按操作系统一键安装最新正式版，或前往 <a href="https://github.com/wushuo894/ani-rss-desktop/releases/latest" target="_blank" rel="noopener noreferrer">GitHub Releases</a> 手动下载。</p>
        </div>
        <div class="dd-tabs" role="tablist" aria-label="桌面端平台">
          <button
            v-for="p in platforms"
            :key="p.key"
            type="button"
            role="tab"
            class="dd-tab"
            :class="{ 'is-active': activePlatform === p.key }"
            :aria-selected="activePlatform === p.key"
            @click="activePlatform = p.key"
          >
            <v-icon :icon="p.icon" size="16" />
            <span>{{ p.label }}</span>
          </button>
        </div>
      </div>

      <!-- macOS -->
      <div v-show="activePlatform === 'macos'" class="dd-pane">
        <div class="dd-cmd-box">
          <div class="dd-cmd-bar">
            <span class="dd-cmd-lang">macOS · Homebrew (Apple Silicon, macOS 12+)</span>
            <button
              type="button"
              class="dd-copy-btn"
              :class="{ 'is-copied': copiedKey === 'macos-install' }"
              @click="copyText(commands.macos, 'macos-install')"
            >
              {{ copiedKey === 'macos-install' ? '已复制' : '复制命令' }}
            </button>
          </div>
          <pre class="dd-code"><code>{{ commands.macos }}</code></pre>
        </div>
        <div class="dd-kv-list">
          <div class="dd-kv-row">
            <span class="dd-kv-k">手动安装包</span>
            <span class="dd-kv-v"><code>ani-rss-desktop-&lt;版本&gt;-arm64.dmg</code>，拖入「应用程序」后启动</span>
          </div>
          <div class="dd-kv-row">
            <span class="dd-kv-k">更新方式</span>
            <span class="dd-kv-v"><code>.dmg</code> 支持应用内自动检查与一键更新；Homebrew 执行 <code>brew upgrade --cask wushuo894/tap/ani-rss-desktop</code></span>
          </div>
          <div class="dd-kv-row">
            <span class="dd-kv-k">开机自启</span>
            <span class="dd-kv-v">需从「应用程序」目录启动 <code>.app</code> 才可注册登录项</span>
          </div>
        </div>
      </div>

      <!-- Windows -->
      <div v-show="activePlatform === 'windows'" class="dd-pane">
        <div class="dd-cmd-box">
          <div class="dd-cmd-bar">
            <span class="dd-cmd-lang">Windows x64 · PowerShell（自动校验 SHA-256 并启动）</span>
            <button
              type="button"
              class="dd-copy-btn"
              :class="{ 'is-copied': copiedKey === 'win-install' }"
              @click="copyText(commands.windows, 'win-install')"
            >
              {{ copiedKey === 'win-install' ? '已复制' : '复制命令' }}
            </button>
          </div>
          <pre class="dd-code"><code>{{ commands.windows }}</code></pre>
        </div>
        <div class="dd-kv-list">
          <div class="dd-kv-row">
            <span class="dd-kv-k">手动安装包</span>
            <span class="dd-kv-v"><code>ani-rss-desktop.exe</code>，下载后直接运行</span>
          </div>
          <div class="dd-kv-row">
            <span class="dd-kv-k">运行依赖</span>
            <span class="dd-kv-v">需要 WebView2 Runtime（Windows 11 默认内置）</span>
          </div>
          <div class="dd-kv-row">
            <span class="dd-kv-k">更新方式</span>
            <span class="dd-kv-v">支持应用内自动检查与一键更新（更新前服务运行中则重启后自动恢复）</span>
          </div>
        </div>
      </div>

      <!-- Linux -->
      <div v-show="activePlatform === 'linux'" class="dd-pane">
        <div class="dd-cmd-box">
          <div class="dd-cmd-bar">
            <span class="dd-cmd-lang">Linux x86_64 · Shell（普通用户运行）</span>
            <button
              type="button"
              class="dd-copy-btn"
              :class="{ 'is-copied': copiedKey === 'linux-install' }"
              @click="copyText(commands.linux, 'linux-install')"
            >
              {{ copiedKey === 'linux-install' ? '已复制' : '复制命令' }}
            </button>
          </div>
          <pre class="dd-code"><code>{{ commands.linux }}</code></pre>
        </div>
        <div class="dd-kv-list">
          <div class="dd-kv-row">
            <span class="dd-kv-k">手动安装包</span>
            <span class="dd-kv-v"><code>.deb</code>（<code>sudo apt install ./ani-rss-desktop_*.deb</code>）或 <code>.rpm</code>（<code>sudo dnf install ./ani-rss-desktop-*.rpm</code>）</span>
          </div>
          <div class="dd-kv-row">
            <span class="dd-kv-k">运行依赖</span>
            <span class="dd-kv-v">需要 <strong>GTK 3</strong>、<strong>WebKitGTK 4.1</strong>，托盘图标需 <strong>AppIndicator</strong>（<a href="https://mygo.run/docs/getting-started#install" target="_blank" rel="noopener noreferrer">依赖说明</a>）</span>
          </div>
          <div class="dd-kv-row">
            <span class="dd-kv-k">更新方式</span>
            <span class="dd-kv-v"><code>install.sh</code> 支持应用内更新；<code>.deb</code> / <code>.rpm</code> 通过系统包管理器升级</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 三步上手 -->
    <div class="dd-steps-grid">
      <div class="dd-step-card">
        <div class="dd-step-badge">1</div>
        <h4>配置 JDK 25</h4>
        <p>进入 <strong>JDK 管理</strong>，自动选用本机 Java 25+，或一键下载 Eclipse Temurin 25。</p>
      </div>
      <div class="dd-step-card">
        <div class="dd-step-badge">2</div>
        <h4>核对数据目录</h4>
        <p>默认 <code>~/ani-rss/</code>；旧版桌面迁移用户先停旧实例，在 <strong>启动设置</strong> 指向原目录即可无缝保留订阅。</p>
      </div>
      <div class="dd-step-card">
        <div class="dd-step-badge">3</div>
        <h4>启动并打开 Web UI</h4>
        <p>点击 <strong>启动</strong> 自动拉取校验 <code>ani-rss.jar</code>，随后点击 <strong>打开 Web UI</strong> 按 <a href="/start">快速开始</a> 完成配置。</p>
      </div>
    </div>

    <!-- 启动设置与常用能力速查 -->
    <div class="dd-card">
      <div class="dd-card-head">
        <div class="dd-head-copy">
          <h3>常用设置与功能速查</h3>
          <p>桌面端配置文件位于 <code>~/ani-rss-desktop/settings.json</code>（Windows 为 <code>%USERPROFILE%\ani-rss-desktop\settings.json</code>）。</p>
        </div>
      </div>
      <div class="dd-kv-list">
        <div class="dd-kv-row">
          <span class="dd-kv-k">端口与地址</span>
          <span class="dd-kv-v">默认 <code>0.0.0.0:7789</code>；将绑定 IP 改为 <code>127.0.0.1</code> 可仅限本机访问，支持自定义 JVM 堆内存与参数</span>
        </div>
        <div class="dd-kv-row">
          <span class="dd-kv-k">概览与日志</span>
          <span class="dd-kv-v">自动读取 <code>config.v2.json</code> 的 <code>apiKey</code> 展示订阅与下载进度；日志支持搜索、复制与一键打开目录</span>
        </div>
        <div class="dd-kv-row">
          <span class="dd-kv-k">托盘与后台</span>
          <span class="dd-kv-v">关闭主窗口自动退到托盘后台运行；托盘快捷面板支持一键启停、打开 Web UI 与检查更新</span>
        </div>
        <div class="dd-kv-row">
          <span class="dd-kv-k">账户与更新</span>
          <span class="dd-kv-v"><strong>启动设置 → 桌面与账户</strong> 可直接重设 Web UI 密码；<strong>概览</strong> 可在线升级 <code>ani-rss.jar</code> 并自动重启</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'

const platforms = [
  {key: 'macos', label: 'macOS', icon: 'mdi-apple'},
  {key: 'windows', label: 'Windows', icon: 'mdi-microsoft-windows'},
  {key: 'linux', label: 'Linux', icon: 'mdi-linux'},
]

const commands = {
  macos: `brew install --cask wushuo894/tap/ani-rss-desktop`,
  windows: `irm https://github.com/wushuo894/ani-rss-desktop/releases/latest/download/install.ps1 | iex`,
  linux: `curl -fsSL https://github.com/wushuo894/ani-rss-desktop/releases/latest/download/install.sh | sh`,
}

const activePlatform = ref('macos')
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
.dd-wrap {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 1.1rem 0 1.4rem;
}

.dd-card {
  padding: var(--ani-doc-card-padding, 20px 22px);
  border-radius: var(--ani-doc-card-radius, 14px);
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.dd-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.9rem;
  flex-wrap: wrap;
  margin-bottom: 0.9rem;
}

.dd-head-copy h3 {
  margin: 0 0 0.25rem;
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.dd-head-copy p {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.dd-head-copy a,
.dd-kv-v a,
.dd-step-card a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 500;
}

.dd-head-copy a:hover,
.dd-kv-v a:hover,
.dd-step-card a:hover {
  text-decoration: underline;
}

.dd-tabs {
  display: inline-flex;
  gap: 0.25rem;
  padding: 0.22rem;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
}

.dd-tab {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  height: 30px;
  padding: 0 0.7rem;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.16s ease, color 0.16s ease;
}

.dd-tab:hover {
  color: var(--vp-c-text-1);
}

.dd-tab.is-active {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.dd-pane {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.dd-cmd-box {
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-code-bg);
  overflow: hidden;
}

.dd-cmd-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 0.45rem 0.75rem;
  border-bottom: 1px solid var(--ani-border);
}

.dd-cmd-lang {
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.dd-copy-btn {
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

.dd-copy-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.dd-copy-btn.is-copied {
  border-color: #22c55e;
  color: #16a34a;
}

.dd-code {
  margin: 0;
  padding: 0.75rem 0.85rem;
  overflow-x: auto;
  font-family: var(--vp-font-family-mono);
  font-size: 0.82rem;
  line-height: 1.55;
  color: var(--vp-c-text-1);
}

.dd-kv-list {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  overflow: hidden;
}

.dd-kv-row {
  display: grid;
  grid-template-columns: 108px minmax(0, 1fr);
  gap: 0.75rem;
  padding: 0.6rem 0.85rem;
  font-size: 0.84rem;
  line-height: 1.55;
  border-bottom: 1px solid var(--ani-border);
}

.dd-kv-row:last-child {
  border-bottom: none;
}

.dd-kv-k {
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.dd-kv-v {
  color: var(--vp-c-text-2);
  word-break: break-word;
}

.dd-wrap code:not(.dd-code code) {
  font-family: var(--vp-font-family-mono);
  font-size: 0.82em;
  padding: 0.12rem 0.35rem;
  border-radius: 5px;
  background: var(--ani-inline-code-bg);
  color: var(--vp-c-text-1);
}

.dd-steps-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.85rem;
}

.dd-step-card {
  padding: 1rem 1.05rem;
  border-radius: 13px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(12px) saturate(140%);
  -webkit-backdrop-filter: blur(12px) saturate(140%);
}

.dd-step-badge {
  width: 24px;
  height: 24px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.55rem;
  font-size: 0.78rem;
  font-weight: 700;
  color: #fff;
  background: var(--vp-c-brand-1);
}

.dd-step-card h4 {
  margin: 0 0 0.35rem;
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.dd-step-card p {
  margin: 0;
  font-size: 0.82rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

@media (max-width: 720px) {
  .dd-steps-grid {
    grid-template-columns: 1fr;
  }

  .dd-kv-row {
    grid-template-columns: 1fr;
    gap: 0.25rem;
  }
}
</style>

<style>
.dd-wrap {
  --ani-border: rgba(15, 23, 42, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.68);
  --ani-surface-muted: rgba(15, 23, 42, 0.032);
  --ani-code-bg: rgba(15, 23, 42, 0.04);
  --ani-inline-code-bg: rgba(15, 23, 42, 0.065);
}

html.dark .dd-wrap {
  --ani-border: rgba(255, 255, 255, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.055);
  --ani-surface-muted: rgba(10, 12, 18, 0.36);
  --ani-code-bg: rgba(10, 12, 18, 0.48);
  --ani-inline-code-bg: rgba(255, 255, 255, 0.08);
}

html.dark .dd-wrap .dd-copy-btn.is-copied {
  color: #4ade80;
}
</style>
