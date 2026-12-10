<template>
  <div class="ani-home vp-raw">
    <!-- Hero -->
    <section class="hero-section">
      <div class="hero-copy">
        <div class="hero-brand">
          <img src="/icon.svg" alt="ANI-RSS Logo" width="54" height="54" />
        </div>
        <h1 class="hero-title">ANI-RSS</h1>
        <p class="hero-desc">
          基于 RSS 的全自动追番工具，一站式完成订阅、下载、重命名、刮削与洗版，让你的动画媒体库始终井井有条。
        </p>
        <div class="hero-actions">
          <a href="/start" class="btn-primary">
            快速开始
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 10h12m-5-5 5 5-5 5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
          <a href="#install" class="btn-secondary">安装部署</a>
          <a href="/add-rss" class="btn-ghost">使用文档</a>
          <a href="/history" class="btn-ghost">更新历史</a>
        </div>
      </div>

      <div class="hero-preview">
        <picture class="light-only">
          <source :srcset="screenshotLightAvif" type="image/avif" />
          <img :src="screenshotLightWebp" alt="ANI-RSS Web UI 浅色界面" loading="eager" />
        </picture>
        <picture class="dark-only">
          <source :srcset="screenshotDarkAvif" type="image/avif" />
          <img :src="screenshotDarkWebp" alt="ANI-RSS Web UI 深色界面" loading="eager" />
        </picture>
      </div>
    </section>

    <!-- 安装方式交互展示 -->
    <section id="install" class="section-block">
      <div class="section-header">
        <h2>选择适合你的部署方式</h2>
        <p>无论是个人电脑开箱即用，还是 NAS / 服务器 24 小时挂机追番，都能在几分钟内完成启动。</p>
      </div>

      <div class="install-tabs" role="tablist" aria-label="安装方式">
        <button
          v-for="tab in installTabs"
          :key="tab.key"
          type="button"
          role="tab"
          class="install-tab"
          :class="{'is-active': activeInstallTab === tab.key}"
          :aria-selected="activeInstallTab === tab.key"
          @click="activeInstallTab = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- 桌面端 -->
      <div v-if="activeInstallTab === 'desktop'" class="install-panel" role="tabpanel">
        <div class="install-grid">
          <div class="install-info">
            <div class="install-kicker">Windows · macOS · Linux</div>
            <h3>ani-rss-desktop 图形桌面端</h3>
            <p>
              专为本机使用打造的管理端：自动管理 JDK 25 与服务进程，提供系统托盘快捷面板、实时日志与一键自更新，无需敲命令行即可轻松上手。
            </p>

            <div class="cmd-stack">
              <div v-for="item in desktopCmds" :key="item.platform" class="cmd-card">
                <div class="cmd-card-head">
                  <span>{{ item.platform }}</span>
                  <button
                    type="button"
                    class="copy-btn"
                    :class="{'is-copied': copiedKey === item.platform}"
                    @click="copyText(item.cmd, item.platform)"
                  >
                    {{ copiedKey === item.platform ? '已复制' : '复制' }}
                  </button>
                </div>
                <pre><code>{{ item.cmd }}</code></pre>
              </div>
            </div>

            <div class="panel-actions">
              <a
                href="https://github.com/wushuo894/ani-rss-desktop/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-primary"
              >
                下载最新安装包
              </a>
              <a href="/deploy/desktop" class="btn-secondary">查看桌面端指南</a>
            </div>
          </div>

          <div class="install-visual">
            <picture class="light-only">
              <source :srcset="desktopLightAvif" type="image/avif" />
              <img :src="desktopLightWebp" alt="ani-rss-desktop 浅色界面截图" loading="lazy" />
            </picture>
            <picture class="dark-only">
              <source :srcset="desktopDarkAvif" type="image/avif" />
              <img :src="desktopDarkWebp" alt="ani-rss-desktop 深色界面截图" loading="lazy" />
            </picture>
          </div>
        </div>
      </div>

      <!-- Docker -->
      <div v-else-if="activeInstallTab === 'docker'" class="install-panel" role="tabpanel">
        <div class="install-grid">
          <div class="install-info">
            <div class="install-kicker">linux/amd64 · linux/arm64</div>
            <h3>Docker / Docker Compose（推荐）</h3>
            <p>
              适合 NAS、软路由与 Linux 服务器长期运行。同时提供轻量体积的 <code>latest</code>（Eclipse Temurin）与更省内存的 <code>openj9</code> 镜像。
            </p>
            <ul class="install-bullets">
              <li>默认 Web 端口 <code>7789</code>，首次登录账号 <code>admin</code> / <code>admin</code></li>
              <li>与下载器部署在同一主机时，务必保持番剧挂载目录一致</li>
              <li>支持通过环境变量灵活配置 <code>PUID/PGID</code>、时区与 <code>MCP</code></li>
            </ul>
            <div class="panel-actions">
              <a href="/deploy/docker" class="btn-primary">查看完整 Docker 教程</a>
              <a
                href="https://hub.docker.com/r/wushuo894/ani-rss"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-secondary"
              >
                Docker Hub
              </a>
            </div>
          </div>

          <div class="install-code-col">
            <div class="subtab-bar">
              <div class="subtab-group">
                <button
                  type="button"
                  class="subtab-btn"
                  :class="{'is-active': dockerMode === 'compose'}"
                  @click="dockerMode = 'compose'"
                >
                  docker-compose.yml
                </button>
                <button
                  type="button"
                  class="subtab-btn"
                  :class="{'is-active': dockerMode === 'run'}"
                  @click="dockerMode = 'run'"
                >
                  docker run
                </button>
              </div>
              <button
                type="button"
                class="copy-btn"
                :class="{'is-copied': copiedKey === `docker-${dockerMode}`}"
                @click="copyText(dockerMode === 'compose' ? dockerCompose : dockerRun, `docker-${dockerMode}`)"
              >
                {{ copiedKey === `docker-${dockerMode}` ? '已复制' : '复制' }}
              </button>
            </div>
            <pre class="code-box"><code>{{ dockerMode === 'compose' ? dockerCompose : dockerRun }}</code></pre>
          </div>
        </div>
      </div>

      <!-- Linux -->
      <div v-else class="install-panel" role="tabpanel">
        <div class="install-grid">
          <div class="install-info">
            <div class="install-kicker">Ubuntu · Debian · CentOS · RHEL</div>
            <h3>Linux 一键安装或脚本运行</h3>
            <p>
              适合希望直接托管在 Linux 宿主机上的用户。支持通过官方脚本注册为 systemd 后台服务，也可下载运行脚本在单目录内快速启动。
            </p>
            <ul class="install-bullets">
              <li>需要 Java 25 运行环境（推荐 <code>openjdk-25-jdk</code>）</li>
              <li>启动后访问 <code>http://127.0.0.1:7789</code> 即可打开 Web UI</li>
              <li>默认登录用户名 <code>admin</code>，默认密码 <code>admin</code></li>
            </ul>
            <div class="panel-actions">
              <a href="/deploy/linux" class="btn-primary">查看 Linux 部署文档</a>
              <a href="/args-and-env" class="btn-secondary">参数与环境变量</a>
            </div>
          </div>

          <div class="install-code-col is-stacked">
            <div class="cmd-card">
              <div class="cmd-card-head">
                <span>安装为 systemd 系统服务</span>
                <button
                  type="button"
                  class="copy-btn"
                  :class="{'is-copied': copiedKey === 'linux-service'}"
                  @click="copyText(linuxServiceCmd, 'linux-service')"
                >
                  {{ copiedKey === 'linux-service' ? '已复制' : '复制' }}
                </button>
              </div>
              <pre><code>{{ linuxServiceCmd }}</code></pre>
            </div>
            <div class="cmd-card">
              <div class="cmd-card-head">
                <span>或直接下载脚本运行</span>
                <button
                  type="button"
                  class="copy-btn"
                  :class="{'is-copied': copiedKey === 'linux-run'}"
                  @click="copyText(linuxRunCmd, 'linux-run')"
                >
                  {{ copiedKey === 'linux-run' ? '已复制' : '复制' }}
                </button>
              </div>
              <pre><code>{{ linuxRunCmd }}</code></pre>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 下载器支持条（点击直达官网） -->
    <section class="section-block downloaders-bar">
      <span class="downloaders-label">无缝对接主流下载器</span>
      <div class="downloaders-list">
        <a href="https://www.qbittorrent.org/" target="_blank" rel="noopener noreferrer" class="downloader-pill">
          <img :src="qbittorrentImg" alt="qBittorrent" width="26" height="26" />
          <span>qBittorrent</span>
        </a>
        <a href="https://transmissionbt.com/" target="_blank" rel="noopener noreferrer" class="downloader-pill">
          <img :src="transmissionImg" alt="Transmission" width="26" height="26" />
          <span>Transmission</span>
        </a>
        <a href="https://aria2.github.io/" target="_blank" rel="noopener noreferrer" class="downloader-pill">
          <img :src="aria2Img" alt="Aria2" width="26" height="26" />
          <span>Aria2</span>
        </a>
      </div>
    </section>

    <!-- 核心特性 -->
    <section class="section-block">
      <div class="section-header">
        <h2>专注自动追番的每个细节</h2>
        <p>从订阅解析、过滤洗版到重命名刮削与通知推送，全部自动化完成。</p>
      </div>
      <div class="feature-grid">
        <div class="feature-card">
          <h3>多源 RSS 订阅与自动洗版</h3>
          <p>内置 Mikan、AniBT、AnimeGarden 等检索入口，支持备用 RSS 源自动补全与高画质洗版，不再错过任何一集更新。</p>
        </div>
        <div class="feature-card">
          <h3>规范重命名与元数据刮削</h3>
          <p>灵活的模板变量按季/集自动整理文件，支持 TMDB 与 Bangumi 元数据刮削，原生友好适配 Emby / Jellyfin / Plex。</p>
        </div>
        <div class="feature-card">
          <h3>精细规则与合集一键下载</h3>
          <p>支持全局与单番剧正则排除、优先关键词与自定义集数偏移规则，番剧完结后也能一键批量下载整季合集。</p>
        </div>
        <div class="feature-card">
          <h3>多渠道通知、播放与 MCP</h3>
          <p>内置网页视频播放与外部播放器唤起，支持 Telegram、邮件、Webhook、Emby 刷新等通知方式，并提供 MCP 协议接入。</p>
        </div>
      </div>
    </section>

    <!-- 社区、赞助与须知 -->
    <section class="section-block">
      <div class="community-grid">
        <div class="community-card">
          <h3>致谢与赞助</h3>
          <div class="sponsor-logo-wrap">
            <img :src="sharonLightImg" alt="SharonNetworks" width="210" class="light-only" loading="lazy" />
            <img :src="sharonDarkImg" alt="SharonNetworks" width="210" class="dark-only" loading="lazy" />
          </div>
          <p>
            本项目的构建与发布环境由 <a href="https://sharon.io" target="_blank" rel="noopener noreferrer">SharonNetworks</a> 提供支持，同时感谢
            <a href="https://github.com/NodeSeekDev/NodeSupport" target="_blank" rel="noopener noreferrer">NodeSupport</a> 对项目的赞助支持。
          </p>
          <div class="sponsor-actions">
            <a href="https://ifdian.net/a/wushuo894" target="_blank" rel="noopener noreferrer" class="ifdian-link">
              <img :src="ifdianImg" alt="在爱发电支持作者" height="36" loading="lazy" />
            </a>
            <a href="/other" class="text-link">查看完整致谢、相关教程与免责声明 →</a>
          </div>
        </div>

        <div class="community-card">
          <h3>贡献者</h3>
          <p>感谢每一位为 ANI-RSS 提交代码、修复问题与完善文档的社区贡献者。</p>
          <div class="contributors-box">
            <Contributors />
          </div>
          <div class="notice-box">
            <strong>推广须知：</strong>请勿在 B 站或中国大陆社交平台发布视频或文章宣传本项目；如确实需要提及，请尽量使用简称 <strong>ASS</strong>。
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import {ref} from 'vue';
import Contributors from './Contributors.vue';
import screenshotLightAvif from '../image/screenshot/screenshot.avif';
import screenshotLightWebp from '../image/screenshot/screenshot.webp';
import screenshotDarkAvif from '../image/screenshot/screenshot-dark.avif';
import screenshotDarkWebp from '../image/screenshot/screenshot-dark.webp';
import desktopLightAvif from '../image/screenshot/desktop.avif';
import desktopLightWebp from '../image/screenshot/desktop.webp';
import desktopDarkAvif from '../image/screenshot/desktop-dark.avif';
import desktopDarkWebp from '../image/screenshot/desktop-dark.webp';
import qbittorrentImg from '../image/Qbittorrent.webp';
import transmissionImg from '../image/Transmission.webp';
import aria2Img from '../image/Aria2.webp';
import sharonLightImg from '../image/sharon-networks.webp';
import sharonDarkImg from '../image/sharon-networks-dark.webp';
import ifdianImg from '../image/support_ifdian.svg';

const activeInstallTab = ref('desktop');
const dockerMode = ref('compose');
const copiedKey = ref('');
let copyTimer = null;

const installTabs = [
  {key: 'desktop', label: '桌面端'},
  {key: 'docker', label: 'Docker 部署'},
  {key: 'linux', label: 'Linux 服务'},
];

const desktopCmds = [
  {
    platform: 'macOS (Homebrew)',
    cmd: 'brew install --cask wushuo894/tap/ani-rss-desktop',
  },
  {
    platform: 'Windows (PowerShell)',
    cmd: 'irm https://github.com/wushuo894/ani-rss-desktop/releases/latest/download/install.ps1 | iex',
  },
  {
    platform: 'Linux x86_64',
    cmd: 'curl -fsSL https://github.com/wushuo894/ani-rss-desktop/releases/latest/download/install.sh | sh',
  },
];

const dockerCompose = `services:
  ani-rss:
    image: wushuo894/ani-rss:latest
    container_name: ani-rss
    environment:
      - PUID=0
      - PGID=0
      - UMASK=022
      - SERVER_PORT=7789
      - CONFIG=/config
      - TZ=Asia/Shanghai
    volumes:
      - ./config:/config
      - /Media:/Media # 与下载器路径保持一致
    restart: always
    network_mode: host`;

const dockerRun = `docker run -d \\
  --name ani-rss \\
  -v ./config:/config \\
  -v /Media:/Media \\
  -e SERVER_PORT=7789 \\
  -e CONFIG=/config \\
  -e TZ=Asia/Shanghai \\
  --network host \\
  --restart always \\
  wushuo894/ani-rss:latest`;

const linuxServiceCmd = `# 安装 JDK 25
sudo apt install openjdk-25-jdk

# 安装 ANI-RSS 为系统服务
sudo bash -c "$(curl -fsSL https://github.com/wushuo894/ani-rss/raw/main/linux/install-ani-rss.sh)"`;

const linuxRunCmd = `mkdir -p /opt/ani-rss && cd /opt/ani-rss
wget https://github.com/wushuo894/ani-rss/raw/main/docker/run.sh
bash ./run.sh`;

const copyText = async (text, key) => {
  try {
    await navigator.clipboard.writeText(text);
    copiedKey.value = key;
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copiedKey.value = '';
    }, 1500);
  } catch {
    // 忽略非安全上下文剪贴板权限异常
  }
};
</script>

<style scoped>
.ani-home {
  max-width: 1120px;
  margin: 0 auto;
  padding: 2.75rem 1.5rem 4.5rem;
  display: flex;
  flex-direction: column;
  gap: 4.5rem;
}

.hero-brand,
.install-tabs,
.install-panel,
.downloaders-bar,
.feature-card,
.community-card {
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
}

/* Hero */
.hero-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 2.25rem;
}

.hero-copy {
  max-width: 44rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hero-brand {
  width: 72px;
  height: 72px;
  border-radius: 18px;
  display: grid;
  place-items: center;
  background: var(--ani-surface);
  border: 1px solid var(--ani-border);
  box-shadow: var(--ani-shadow);
  margin-bottom: 1.2rem;
}

.hero-title {
  margin: 0;
  font-size: clamp(2.4rem, 5vw, 3.5rem);
  font-weight: 800;
  letter-spacing: -0.035em;
  line-height: 1.1;
  color: var(--vp-c-text-1);
}

.hero-desc {
  margin: 1rem 0 0;
  font-size: clamp(1rem, 1.75vw, 1.125rem);
  line-height: 1.72;
  color: var(--vp-c-text-2);
}

.hero-actions {
  margin-top: 1.75rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.7rem;
}

.btn-primary,
.btn-secondary,
.btn-ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  height: 40px;
  padding: 0 1.2rem;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.16s ease, background-color 0.16s ease, border-color 0.16s ease, opacity 0.16s ease;
}

.btn-primary {
  background: var(--vp-c-brand-1);
  color: #ffffff;
  border: 1px solid transparent;
}

.btn-primary:hover {
  background: var(--vp-c-brand-2);
  color: #ffffff;
  transform: translateY(-1px);
}

.btn-secondary {
  background: var(--ani-surface);
  color: var(--vp-c-text-1);
  border: 1px solid var(--ani-border-strong);
}

.btn-secondary:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--ani-surface-subtle);
  transform: translateY(-1px);
}

.btn-ghost {
  color: var(--vp-c-text-2);
  border: 1px solid transparent;
}

.btn-ghost:hover {
  color: var(--vp-c-text-1);
  background: var(--ani-surface-subtle);
}

.hero-preview {
  width: 100%;
  max-width: 60rem;
}

.hero-preview img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 12px;
}

/* 通用区块 */
.section-block {
  scroll-margin-top: 5.5rem;
}

.section-header {
  text-align: center;
  max-width: 40rem;
  margin: 0 auto 1.85rem;
}

.section-header h2 {
  margin: 0;
  font-size: clamp(1.5rem, 2.8vw, 1.95rem);
  font-weight: 750;
  letter-spacing: -0.025em;
  line-height: 1.25;
  color: var(--vp-c-text-1);
}

.section-header p {
  margin: 0.65rem 0 0;
  font-size: 0.96rem;
  line-height: 1.68;
  color: var(--vp-c-text-2);
}

/* 安装方式切换 */
.install-tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.35rem;
  padding: 0.35rem;
  width: fit-content;
  max-width: 100%;
  margin: 0 auto 1.35rem;
  border: 1px solid var(--ani-border);
  border-radius: 12px;
  background: var(--ani-surface);
}

.install-tab {
  height: 36px;
  padding: 0 1.05rem;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.16s ease, background-color 0.16s ease, border-color 0.16s ease;
}

.install-tab:hover {
  color: var(--vp-c-text-1);
  background: var(--ani-surface-subtle);
}

.install-tab.is-active {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border-color: rgba(217, 78, 42, 0.24);
}

.install-panel {
  min-width: 0;
  max-width: 100%;
  padding: 1.65rem;
  border: 1px solid var(--ani-border);
  border-radius: 16px;
  background: var(--ani-surface);
  box-shadow: var(--ani-shadow);
}

.install-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: 1.75rem;
  align-items: center;
}

.install-info,
.install-visual {
  min-width: 0;
  max-width: 100%;
}

.install-kicker {
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
  margin-bottom: 0.4rem;
}

.install-info h3 {
  margin: 0;
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.install-info p {
  margin: 0.65rem 0 0;
  font-size: 0.92rem;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}

.install-info code {
  padding: 0.14em 0.38em;
  border-radius: 5px;
  background: var(--ani-surface-subtle);
  border: 1px solid var(--ani-border);
  font-family: var(--vp-font-family-mono);
  font-size: 0.85em;
  word-break: break-word;
}

.install-bullets {
  margin: 0.95rem 0 0;
  padding-left: 1.15rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  font-size: 0.9rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.cmd-stack {
  margin-top: 1.1rem;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.cmd-card {
  min-width: 0;
  max-width: 100%;
  border: 1px solid var(--ani-border);
  border-radius: 10px;
  background: var(--ani-surface-subtle);
  overflow: hidden;
}

.cmd-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.42rem 0.75rem;
  border-bottom: 1px solid var(--ani-border);
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.cmd-card pre {
  margin: 0;
  max-width: 100%;
  padding: 0.68rem 0.85rem;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  font-family: var(--vp-font-family-mono);
  font-size: 0.79rem;
  line-height: 1.55;
  color: var(--vp-c-text-1);
}

.copy-btn {
  padding: 0.18rem 0.58rem;
  border: 1px solid var(--ani-border-strong);
  border-radius: 6px;
  background: var(--ani-surface);
  color: var(--vp-c-text-2);
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.copy-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.copy-btn.is-copied {
  border-color: #16a34a;
  color: #16a34a;
}

.panel-actions {
  margin-top: 1.3rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.install-visual img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 10px;
}

.install-code-col {
  min-width: 0;
  border: 1px solid var(--ani-border);
  border-radius: 12px;
  background: var(--ani-surface-subtle);
  overflow: hidden;
}

.install-code-col.is-stacked {
  border: none;
  background: transparent;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.subtab-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.45rem 0.75rem;
  border-bottom: 1px solid var(--ani-border);
}

.subtab-group {
  display: flex;
  gap: 0.35rem;
}

.subtab-btn {
  padding: 0.26rem 0.65rem;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}

.subtab-btn.is-active {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.code-box {
  margin: 0;
  padding: 0.95rem 1rem;
  overflow-x: auto;
  font-family: var(--vp-font-family-mono);
  font-size: 0.8rem;
  line-height: 1.6;
  color: var(--vp-c-text-1);
}

/* 下载器支持条 */
.downloaders-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.15rem 1.45rem;
  border: 1px solid var(--ani-border);
  border-radius: 14px;
  background: var(--ani-surface);
}

.downloaders-label {
  font-size: 0.9rem;
  font-weight: 650;
  color: var(--vp-c-text-2);
}

.downloaders-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
}

.downloader-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 0.9rem;
  border: 1px solid var(--ani-border);
  border-radius: 10px;
  background: var(--ani-surface-subtle);
  color: var(--vp-c-text-1);
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  transition: border-color 0.16s ease, transform 0.16s ease;
}

.downloader-pill:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-1px);
}

.downloader-pill img {
  display: block;
  border-radius: 6px;
}

/* 特性卡片 */
.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.feature-card {
  padding: 1.4rem 1.5rem;
  border: 1px solid var(--ani-border);
  border-radius: 14px;
  background: var(--ani-surface);
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.feature-card:hover {
  border-color: var(--ani-border-strong);
  transform: translateY(-2px);
}

.feature-card h3 {
  margin: 0;
  font-size: 1.03rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.feature-card p {
  margin: 0.55rem 0 0;
  font-size: 0.9rem;
  line-height: 1.68;
  color: var(--vp-c-text-2);
}

/* 社区与致谢 */
.community-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.community-card {
  padding: 1.5rem;
  border: 1px solid var(--ani-border);
  border-radius: 14px;
  background: var(--ani-surface);
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.community-card h3 {
  margin: 0;
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.community-card p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.68;
  color: var(--vp-c-text-2);
}

.community-card a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 600;
}

.community-card a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.sponsor-logo-wrap img {
  display: block;
  max-width: 100%;
  height: auto;
}

.sponsor-actions {
  margin-top: auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 0.5rem;
}

.ifdian-link img {
  display: block;
  border-radius: 8px;
}

.text-link {
  font-size: 0.85rem;
}

.contributors-box {
  min-height: 48px;
}

.notice-box {
  margin-top: auto;
  padding: 0.75rem 0.95rem;
  border: 1px solid var(--ani-border);
  border-radius: 10px;
  background: var(--ani-surface-subtle);
  font-size: 0.84rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.notice-box strong {
  color: var(--vp-c-text-1);
}

.feature-card,
.community-card {
  min-width: 0;
  max-width: 100%;
}

.code-box {
  max-width: 100%;
  -webkit-overflow-scrolling: touch;
}

@media (max-width: 900px) {
  .install-grid,
  .feature-grid,
  .community-grid {
    grid-template-columns: 1fr;
  }

  .install-panel {
    padding: 1.25rem;
  }
}

@media (max-width: 640px) {
  .ani-home {
    padding: 1.75rem 1rem 3rem;
    gap: 2.75rem;
    overflow-x: clip;
  }

  .hero-section {
    gap: 1.75rem;
  }

  .hero-brand {
    width: 62px;
    height: 62px;
    border-radius: 16px;
    margin-bottom: 1rem;
  }

  .hero-brand img {
    width: 44px;
    height: 44px;
  }

  .hero-actions {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.55rem;
  }

  .hero-actions .btn-primary,
  .hero-actions .btn-secondary,
  .hero-actions .btn-ghost {
    width: 100%;
    height: 40px;
    padding: 0 0.75rem;
    font-size: 0.875rem;
  }

  .hero-actions .btn-ghost {
    border-color: var(--ani-border);
    background: var(--ani-surface);
  }

  .install-tabs {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.25rem;
    padding: 0.3rem;
  }

  .install-tab {
    width: 100%;
    height: 36px;
    padding: 0 0.35rem;
    font-size: 0.82rem;
    white-space: nowrap;
  }

  .install-panel {
    padding: 1rem;
    border-radius: 14px;
  }

  .install-info h3 {
    font-size: 1.18rem;
  }

  .cmd-card pre,
  .code-box {
    font-size: 0.74rem;
    padding: 0.65rem 0.75rem;
  }

  .subtab-bar {
    flex-wrap: wrap;
    padding: 0.45rem 0.6rem;
  }

  .subtab-btn {
    padding: 0.24rem 0.5rem;
    font-size: 0.75rem;
  }

  .panel-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.55rem;
  }

  .panel-actions .btn-primary,
  .panel-actions .btn-secondary {
    width: 100%;
    padding: 0 0.65rem;
    font-size: 0.84rem;
  }

  .downloaders-bar {
    padding: 1rem;
    justify-content: center;
    text-align: center;
    gap: 0.75rem;
  }

  .downloaders-list {
    width: 100%;
    justify-content: center;
    gap: 0.5rem;
  }

  .downloader-pill {
    padding: 0.4rem 0.75rem;
    font-size: 0.82rem;
  }

  .feature-card,
  .community-card {
    padding: 1.15rem;
  }

  .sponsor-actions {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>

<style>
.ani-home {
  --ani-surface: rgba(255, 255, 255, 0.48);
  --ani-surface-subtle: rgba(255, 255, 255, 0.36);
}

html.dark .ani-home {
  --ani-surface: rgba(255, 255, 255, 0.055);
  --ani-surface-subtle: rgba(10, 12, 18, 0.38);
  --ani-border: rgba(255, 255, 255, 0.11);
  --ani-border-strong: rgba(255, 255, 255, 0.2);
  --ani-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.07), 0 12px 32px rgba(0, 0, 0, 0.28);
}

html.dark .ani-home .hero-brand,
html.dark .ani-home .install-tabs,
html.dark .ani-home .install-panel,
html.dark .ani-home .downloaders-bar,
html.dark .ani-home .feature-card,
html.dark .ani-home .community-card {
  box-shadow: var(--ani-shadow);
}

html.dark .ani-home .feature-card:hover,
html.dark .ani-home .downloader-pill:hover {
  background: rgba(255, 255, 255, 0.085);
}
</style>
