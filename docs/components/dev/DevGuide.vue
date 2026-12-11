<template>
  <div class="dg-wrap vp-raw">
    <!-- 顶部 4 步快速跳转 -->
    <div class="dg-nav">
      <a href="#flow" class="dg-nav-pill">1. 贡献流程</a>
      <a href="#env" class="dg-nav-pill">2. 环境配置</a>
      <a href="#start" class="dg-nav-pill">3. 启动联调</a>
      <a href="#build" class="dg-nav-pill">4. 本地编译</a>
    </div>

    <!-- 1. 贡献流程 -->
    <div id="flow" class="dg-card">
      <div class="dg-card-head">
        <div>
          <h3>1. 贡献代码流程</h3>
          <p>基于个人 Fork 仓库切出特性分支开发，统一向原项目 <code>test</code> 分支提交 PR。</p>
        </div>
        <a href="/dev/webui" class="dg-link-btn">第三方 WebUI 开发 →</a>
      </div>

      <div class="dg-step-grid">
        <div v-for="(s, idx) in flowSteps" :key="s.title" class="dg-step-item">
          <span class="dg-num">{{ idx + 1 }}</span>
          <div class="dg-step-body">
            <strong>{{ s.title }}</strong>
            <span>{{ s.desc }}</span>
          </div>
        </div>
      </div>

      <div class="dg-warn">
        <strong>提交须知：</strong>先 Fork 再开发；<strong>禁止</strong>直接向 <code>main</code> 分支提交；提交 PR 前先在本地验证构建与运行无异常。
      </div>
    </div>

    <!-- 2. 环境配置 -->
    <div id="env" class="dg-card">
      <div class="dg-card-head">
        <div>
          <h3>2. 开发环境配置</h3>
          <p>按操作系统切换查看工具链安装命令（Git / JDK 25 / Maven / Node.js / pnpm）。</p>
        </div>
      </div>

      <div class="dg-tabs">
        <button
          v-for="item in platforms"
          :key="item.key"
          type="button"
          class="dg-tab"
          :class="{ 'is-active': os === item.key }"
          @click="os = item.key"
        >
          {{ item.label }}
        </button>
      </div>

      <!-- 单根 div + v-show，避免 SSR Hydration 空白 -->
      <div
        v-for="item in platforms"
        :key="item.key"
        v-show="os === item.key"
        class="dg-panel"
      >
        <div class="dg-code-head">
          <span>{{ item.subtitle }}</span>
          <button
            type="button"
            class="dg-copy-btn"
            @click="copyText(item.script, `env-${item.key}`)"
          >
            {{ copiedKey === `env-${item.key}` ? '已复制' : '复制命令' }}
          </button>
        </div>
        <pre class="dg-code"><code>{{ item.script }}</code></pre>
        <div v-if="item.note" class="dg-warn dg-mt" v-html="item.note" />
      </div>
    </div>

    <!-- 3. 启动联调 -->
    <div id="start" class="dg-card">
      <div class="dg-card-head">
        <div>
          <h3>3. 启动前后端联调</h3>
          <p>后端监听 <code>7789</code>，前端 Vite 开发服务器监听 <code>37789</code> 并自动代理 API。</p>
        </div>
      </div>

      <div class="dg-kv-list">
        <div class="dg-kv-row">
          <span class="dg-kv-k">① 端口检查</span>
          <span class="dg-kv-v">若本机已运行正式版 <code>ani-rss</code> 并占用 <code>7789</code>，请先停止。</span>
        </div>
        <div class="dg-kv-row">
          <span class="dg-kv-k">② 启动后端</span>
          <span class="dg-kv-v">用 <a href="https://www.jetbrains.com/idea/" target="_blank" rel="noopener noreferrer">IntelliJ IDEA ↗</a> 打开项目，运行 <code>ani-rss-application/src/main/java/ani/rss/AniRssApplication.java</code>。</span>
        </div>
        <div class="dg-kv-row">
          <span class="dg-kv-k">③ 启动前端</span>
          <span class="dg-kv-v">
            <div class="dg-inline-cmd">
              <code>cd ani-rss-ui &amp;&amp; pnpm install &amp;&amp; pnpm dev</code>
              <button
                type="button"
                class="dg-copy-btn"
                @click="copyText('cd ani-rss-ui && pnpm install && pnpm dev', 'dev-ui')"
              >
                {{ copiedKey === 'dev-ui' ? '已复制' : '复制' }}
              </button>
            </div>
          </span>
        </div>
        <div class="dg-kv-row">
          <span class="dg-kv-k">④ 浏览器访问</span>
          <span class="dg-kv-v">打开 <code>http://127.0.0.1:37789</code> 开始实时热更新开发。</span>
        </div>
      </div>
    </div>

    <!-- 4. 本地编译 -->
    <div id="build" class="dg-card">
      <div class="dg-card-head">
        <div>
          <h3>4. 本地编译打包</h3>
          <p>出现 <code>BUILD SUCCESS</code> 即表示构建成功；完整打包脚本见 <a href="https://github.com/wushuo894/ani-rss/blob/main/package.sh" target="_blank" rel="noopener noreferrer">package.sh ↗</a>。</p>
        </div>
        <button
          type="button"
          class="dg-copy-btn"
          @click="copyText(mvnCmd, 'mvn')"
        >
          {{ copiedKey === 'mvn' ? '已复制命令' : '复制打包命令' }}
        </button>
      </div>

      <pre class="dg-code"><code>{{ mvnCmd }}</code></pre>

      <div class="dg-out-grid">
        <div class="dg-out-item">
          <code>ani-rss-application/target/ani-rss.jar</code>
          <span>跨平台可执行 JAR</span>
        </div>
        <div class="dg-out-item">
          <code>ani-rss-application/target/ani-rss.exe</code>
          <span>Windows 启动器</span>
        </div>
      </div>

      <div class="dg-win-box">
        <div class="dg-code-head">
          <span>Windows 编译需将 Git 工具路径加入系统 <code>PATH</code>（macOS / Linux 可忽略）</span>
          <button
            type="button"
            class="dg-copy-btn"
            @click="copyText(winPaths, 'win-path')"
          >
            {{ copiedKey === 'win-path' ? '已复制' : '复制路径' }}
          </button>
        </div>
        <pre class="dg-code"><code>{{ winPaths }}</code></pre>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'

const os = ref('macos')
const copiedKey = ref('')
let timer = null

const flowSteps = [
  {title: 'Fork 仓库', desc: '将 wushuo894/ani-rss Fork 到个人账户'},
  {title: '克隆并切分支', desc: 'Clone 仓库并基于 test 切出新特性分支'},
  {title: '本地开发测试', desc: '完成改动并在本地完整验证功能与构建'},
  {title: '提交 PR 至 test', desc: '发起 Pull Request 并解决冲突，等待 CI 与审核'},
]

const platforms = [
  {
    key: 'macos',
    label: 'macOS (Homebrew)',
    subtitle: '通过 Homebrew 安装 Git / GraalVM JDK 25 / Maven / Node.js / pnpm',
    script: `/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
brew update && brew install git graalvm-jdk@25 maven node
npm install -g pnpm`,
  },
  {
    key: 'linux',
    label: 'Linux (Debian / Ubuntu)',
    subtitle: '适用于 Debian / Ubuntu / Kali 等 APT 系发行版',
    script: `sudo apt update
sudo apt install -y git openjdk-25-jdk maven nodejs npm
npm install -g pnpm`,
  },
  {
    key: 'windows',
    label: 'Windows (winget)',
    subtitle: '通过 winget 安装 Git / Temurin JDK 25 / Node.js / pnpm',
    script: `winget install --id Git.Git
winget install --id EclipseAdoptium.Temurin.25.JDK
winget install --id OpenJS.NodeJS
npm install -g pnpm`,
    note: '<strong>Maven 提示：</strong>winget 暂未收录 Maven，请手动下载并配置环境变量（参考 <a href="https://phoenixnap.com/kb/install-maven-windows" target="_blank" rel="noopener noreferrer">Windows 安装 Maven 指南 ↗</a>）。',
  },
]

const mvnCmd = 'mvn -B package -DskipTests --file pom.xml'
const winPaths = `C:\\Program Files\\Git\\bin
C:\\Program Files\\Git\\usr\\bin
C:\\Program Files\\Git\\mingw64\\bin`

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
.dg-wrap {
  --dg-surface: rgba(255, 255, 255, 0.68);
  --dg-surface-sub: rgba(15, 23, 42, 0.032);
  --dg-border: rgba(15, 23, 42, 0.09);
  --dg-text: #1c1c1e;
  --dg-text-muted: #52525b;
  --dg-accent: #e05a2b;
  --dg-accent-soft: rgba(224, 90, 43, 0.1);
  --dg-accent-border: rgba(224, 90, 43, 0.32);

  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 16px 0 24px;
  color: var(--dg-text);
  font-size: 14px;
  line-height: 1.65;
}

.dg-nav {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.dg-nav-pill {
  padding: 6px 13px;
  border-radius: 999px;
  background: var(--dg-surface);
  border: 1px solid var(--dg-border);
  color: var(--dg-text);
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.dg-nav-pill:hover {
  border-color: var(--dg-accent-border);
  color: var(--dg-accent);
}

.dg-card {
  padding: 20px 22px;
  border-radius: 14px;
  background: var(--dg-surface);
  border: 1px solid var(--dg-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
  scroll-margin-top: 84px;
}

.dg-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.dg-card-head h3 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: var(--dg-text);
}

.dg-card-head p {
  margin: 0;
  font-size: 13.5px;
  color: var(--dg-text-muted);
}

.dg-card-head a,
.dg-kv-v a {
  color: var(--dg-accent);
  font-weight: 600;
  text-decoration: none;
}

.dg-card-head a:hover,
.dg-kv-v a:hover {
  text-decoration: underline;
}

.dg-card-head code,
.dg-kv-v code,
.dg-warn code,
.dg-code-head code {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--dg-accent-soft);
  color: var(--dg-accent);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
  word-break: break-all;
}

.dg-link-btn,
.dg-copy-btn {
  padding: 5px 11px;
  border-radius: 8px;
  border: 1px solid var(--dg-accent-border);
  background: var(--dg-accent-soft);
  color: var(--dg-accent);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  white-space: nowrap;
}

.dg-step-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 12px;
}

.dg-step-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 11px 13px;
  border-radius: 10px;
  background: var(--dg-surface-sub);
  border: 1px solid var(--dg-border);
}

.dg-num {
  flex: none;
  width: 24px;
  height: 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: var(--dg-accent-soft);
  border: 1px solid var(--dg-accent-border);
  color: var(--dg-accent);
  font-size: 12px;
  font-weight: 700;
  font-family: var(--vp-font-family-mono);
}

.dg-step-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dg-step-body strong {
  font-size: 13.5px;
  color: var(--dg-text);
}

.dg-step-body span {
  font-size: 12.5px;
  color: var(--dg-text-muted);
}

.dg-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}

.dg-tab {
  padding: 7px 14px;
  border-radius: 10px;
  border: 1px solid var(--dg-border);
  background: var(--dg-surface-sub);
  color: var(--dg-text-muted);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.dg-tab.is-active {
  background: var(--dg-accent-soft);
  border-color: var(--dg-accent-border);
  color: var(--dg-accent);
}

.dg-panel,
.dg-win-box {
  padding: 12px 14px;
  border-radius: 11px;
  background: var(--dg-surface-sub);
  border: 1px solid var(--dg-border);
}

.dg-win-box {
  margin-top: 12px;
}

.dg-code-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 8px;
  font-size: 12.5px;
  color: var(--dg-text-muted);
}

.dg-code {
  margin: 0;
  padding: 10px 12px;
  border-radius: 9px;
  background: var(--dg-surface);
  border: 1px solid var(--dg-border);
  overflow-x: auto;
  font-size: 12.5px;
  line-height: 1.65;
  font-family: var(--vp-font-family-mono);
  color: var(--dg-text);
}

.dg-kv-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dg-kv-row {
  display: grid;
  grid-template-columns: 118px minmax(0, 1fr);
  gap: 12px;
  align-items: center;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--dg-surface-sub);
  border: 1px solid var(--dg-border);
}

.dg-kv-k {
  font-size: 13px;
  font-weight: 700;
  color: var(--dg-text);
}

.dg-kv-v {
  font-size: 13px;
  color: var(--dg-text-muted);
}

.dg-inline-cmd {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.dg-out-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-top: 12px;
}

.dg-out-item {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--dg-surface-sub);
  border: 1px solid var(--dg-border);
}

.dg-out-item code {
  color: var(--dg-accent);
  font-size: 12px;
  font-weight: 700;
  font-family: var(--vp-font-family-mono);
  word-break: break-all;
}

.dg-out-item span {
  font-size: 12.5px;
  color: var(--dg-text-muted);
}

.dg-warn {
  padding: 10px 13px;
  border-radius: 10px;
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.28);
  font-size: 13px;
  color: var(--dg-text-muted);
}

.dg-warn strong {
  color: var(--dg-text);
}

.dg-warn :deep(a) {
  color: var(--dg-accent);
  font-weight: 600;
  text-decoration: none;
}

.dg-mt {
  margin-top: 10px;
}

@media (max-width: 720px) {
  .dg-step-grid,
  .dg-kv-row,
  .dg-out-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
html.dark .dg-wrap {
  --dg-surface: rgba(255, 255, 255, 0.055);
  --dg-surface-sub: rgba(10, 12, 18, 0.36);
  --dg-border: rgba(255, 255, 255, 0.09);
  --dg-text: #f4f4f6;
  --dg-text-muted: #a8a8b3;
  --dg-accent: #ff7a45;
  --dg-accent-soft: rgba(255, 122, 69, 0.16);
  --dg-accent-border: rgba(255, 122, 69, 0.36);
}
</style>
