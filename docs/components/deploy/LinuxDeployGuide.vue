<template>
  <div class="lx-wrap vp-raw">
    <!-- 桌面环境提示 -->
    <div class="lx-tip-bar">
      <v-icon icon="mdi-laptop" size="18" class="lx-tip-icon" />
      <span>如果你使用的是带图形界面的 Linux x86_64 电脑，推荐直接使用 <a href="/deploy/desktop">ani-rss-desktop 桌面端</a> 图形化管理服务与 JDK。</span>
    </div>

    <!-- 主部署卡片 -->
    <div class="lx-card">
      <div class="lx-card-head">
        <div class="lx-head-copy">
          <h3>选择部署方式</h3>
          <p>支持 Ubuntu / Debian / CentOS / RHEL，需要 Java 25 运行环境。</p>
        </div>
        <div class="lx-tabs" role="tablist" aria-label="Linux 部署方式">
          <button
            type="button"
            role="tab"
            class="lx-tab"
            :class="{ 'is-active': mode === 'systemd' }"
            :aria-selected="mode === 'systemd'"
            @click="mode = 'systemd'"
          >
            系统服务（推荐）
          </button>
          <button
            type="button"
            role="tab"
            class="lx-tab"
            :class="{ 'is-active': mode === 'script' }"
            :aria-selected="mode === 'script'"
            @click="mode = 'script'"
          >
            直接运行
          </button>
        </div>
      </div>

      <!-- systemd 系统服务 -->
      <div v-show="mode === 'systemd'" class="lx-pane">
        <div class="lx-distro-row">
          <span class="lx-distro-label">发行版：</span>
          <button
            type="button"
            class="lx-pill"
            :class="{ 'is-active': distro === 'debian' }"
            @click="distro = 'debian'"
          >
            Ubuntu / Debian (apt)
          </button>
          <button
            type="button"
            class="lx-pill"
            :class="{ 'is-active': distro === 'rhel' }"
            @click="distro = 'rhel'"
          >
            CentOS / RHEL (dnf)
          </button>
        </div>

        <div class="lx-cmd-box">
          <div class="lx-cmd-bar">
            <span class="lx-cmd-title">1. 安装 JDK 25</span>
            <button
              type="button"
              class="lx-copy-btn"
              :class="{ 'is-copied': copiedKey === 'jdk' }"
              @click="copyText(jdkCmd, 'jdk')"
            >
              {{ copiedKey === 'jdk' ? '已复制' : '复制' }}
            </button>
          </div>
          <pre class="lx-code"><code>{{ jdkCmd }}</code></pre>
        </div>

        <div class="lx-cmd-box">
          <div class="lx-cmd-bar">
            <span class="lx-cmd-title">2. 一键安装 ANI-RSS 并注册 systemd 服务</span>
            <button
              type="button"
              class="lx-copy-btn"
              :class="{ 'is-copied': copiedKey === 'install' }"
              @click="copyText(installCmd, 'install')"
            >
              {{ copiedKey === 'install' ? '已复制' : '复制' }}
            </button>
          </div>
          <pre class="lx-code"><code>{{ installCmd }}</code></pre>
        </div>
      </div>

      <!-- 直接运行 -->
      <div v-show="mode === 'script'" class="lx-pane">
        <div class="lx-cmd-box">
          <div class="lx-cmd-bar">
            <span class="lx-cmd-title">下载脚本并前台/后台运行（需已安装 JDK 25）</span>
            <button
              type="button"
              class="lx-copy-btn"
              :class="{ 'is-copied': copiedKey === 'direct' }"
              @click="copyText(directCmd, 'direct')"
            >
              {{ copiedKey === 'direct' ? '已复制' : '复制命令' }}
            </button>
          </div>
          <pre class="lx-code"><code>{{ directCmd }}</code></pre>
        </div>
      </div>

      <!-- 访问信息条 -->
      <div class="lx-info-grid">
        <div class="lx-info-item">
          <span class="lx-info-k">访问地址</span>
          <span class="lx-info-v"><code>http://127.0.0.1:7789</code>（远程请替换为服务器 IP）</span>
        </div>
        <div class="lx-info-item">
          <span class="lx-info-k">默认账号</span>
          <span class="lx-info-v">用户名与密码均为 <code>admin</code>，登录后请前往 <a href="/start">快速开始</a> 完成配置</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {computed, ref} from 'vue'

const mode = ref('systemd')
const distro = ref('debian')
const copiedKey = ref('')
let timer = null

const jdkCmd = computed(() =>
  distro.value === 'debian'
    ? 'sudo apt update && sudo apt install -y openjdk-25-jdk'
    : 'sudo dnf install -y java-25-openjdk'
)

const installCmd = `sudo bash -c "$(curl -fsSL https://github.com/wushuo894/ani-rss/raw/main/linux/install-ani-rss.sh)"`

const directCmd = `mkdir -p /opt/ani-rss && cd /opt/ani-rss
wget https://github.com/wushuo894/ani-rss/raw/main/docker/run.sh
bash ./run.sh`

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
.lx-wrap {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 1.1rem 0 1.4rem;
}

.lx-tip-bar {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.72rem 0.95rem;
  border-radius: 12px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.lx-tip-icon {
  color: var(--vp-c-brand-1);
  flex-shrink: 0;
}

.lx-tip-bar a,
.lx-info-v a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 500;
}

.lx-tip-bar a:hover,
.lx-info-v a:hover {
  text-decoration: underline;
}

.lx-card {
  padding: var(--ani-doc-card-padding, 20px 22px);
  border-radius: var(--ani-doc-card-radius, 14px);
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.lx-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.9rem;
  flex-wrap: wrap;
  margin-bottom: 0.9rem;
}

.lx-head-copy h3 {
  margin: 0 0 0.25rem;
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.lx-head-copy p {
  margin: 0;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}

.lx-tabs {
  display: inline-flex;
  gap: 0.25rem;
  padding: 0.22rem;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
}

.lx-tab {
  height: 30px;
  padding: 0 0.75rem;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.16s ease, color 0.16s ease;
}

.lx-tab:hover {
  color: var(--vp-c-text-1);
}

.lx-tab.is-active {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.lx-pane {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 0.9rem;
}

.lx-distro-row {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
}

.lx-distro-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.lx-pill {
  height: 26px;
  padding: 0 0.65rem;
  border-radius: 999px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  color: var(--vp-c-text-2);
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.16s ease, color 0.16s ease, background 0.16s ease;
}

.lx-pill.is-active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.lx-cmd-box {
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-code-bg);
  overflow: hidden;
}

.lx-cmd-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 0.45rem 0.75rem;
  border-bottom: 1px solid var(--ani-border);
}

.lx-cmd-title {
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.lx-copy-btn {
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

.lx-copy-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.lx-copy-btn.is-copied {
  border-color: #22c55e;
  color: #16a34a;
}

.lx-code {
  margin: 0;
  padding: 0.75rem 0.85rem;
  overflow-x: auto;
  font-family: var(--vp-font-family-mono);
  font-size: 0.82rem;
  line-height: 1.55;
  color: var(--vp-c-text-1);
}

.lx-info-grid {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  overflow: hidden;
}

.lx-info-item {
  display: grid;
  grid-template-columns: 92px minmax(0, 1fr);
  gap: 0.75rem;
  padding: 0.6rem 0.85rem;
  font-size: 0.84rem;
  line-height: 1.5;
  border-bottom: 1px solid var(--ani-border);
}

.lx-info-item:last-child {
  border-bottom: none;
}

.lx-info-k {
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.lx-info-v {
  color: var(--vp-c-text-2);
}

.lx-wrap code:not(.lx-code code) {
  font-family: var(--vp-font-family-mono);
  font-size: 0.82em;
  padding: 0.12rem 0.35rem;
  border-radius: 5px;
  background: var(--ani-inline-code-bg);
  color: var(--vp-c-text-1);
}

@media (max-width: 640px) {
  .lx-info-item {
    grid-template-columns: 1fr;
    gap: 0.2rem;
  }
}
</style>

<style>
.lx-wrap {
  --ani-border: rgba(15, 23, 42, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.68);
  --ani-surface-muted: rgba(15, 23, 42, 0.032);
  --ani-code-bg: rgba(15, 23, 42, 0.04);
  --ani-inline-code-bg: rgba(15, 23, 42, 0.065);
}

html.dark .lx-wrap {
  --ani-border: rgba(255, 255, 255, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.055);
  --ani-surface-muted: rgba(10, 12, 18, 0.36);
  --ani-code-bg: rgba(10, 12, 18, 0.48);
  --ani-inline-code-bg: rgba(255, 255, 255, 0.08);
}

html.dark .lx-wrap .lx-copy-btn.is-copied {
  color: #4ade80;
}
</style>
