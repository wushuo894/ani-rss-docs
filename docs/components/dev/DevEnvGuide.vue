<template>
  <div class="de-wrap vp-raw">
    <div class="de-card">
      <div class="de-card-head">
        <div>
          <h3>基础工具链要求</h3>
          <p>按操作系统切换查看对应安装命令，支持一键复制。</p>
        </div>
        <a href="/dev/start" class="de-next-btn">下一步：开始开发 →</a>
      </div>

      <div class="de-chips">
        <span class="de-chip">Git</span>
        <span class="de-chip">JDK 25</span>
        <span class="de-chip">Maven</span>
        <span class="de-chip">Node.js</span>
        <span class="de-chip">pnpm</span>
      </div>

      <div class="de-tabs">
        <button
          v-for="item in platforms"
          :key="item.key"
          type="button"
          class="de-tab"
          :class="{ 'is-active': os === item.key }"
          @click="os = item.key"
        >
          {{ item.label }}
        </button>
      </div>

      <!-- 单根 div + v-show，避免 VitePress SSR Hydration 空白 -->
      <div
        v-for="item in platforms"
        :key="item.key"
        v-show="os === item.key"
        class="de-panel"
      >
        <div class="de-code-head">
          <span>{{ item.subtitle }}</span>
          <button
            type="button"
            class="de-copy-btn"
            @click="copyText(item.script, item.key)"
          >
            {{ copiedKey === item.key ? '已复制' : '复制命令' }}
          </button>
        </div>
        <pre class="de-code"><code>{{ item.script }}</code></pre>
        <div v-if="item.note" class="de-note" v-html="item.note" />
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'

const os = ref('macos')
const copiedKey = ref('')
let timer = null

const platforms = [
  {
    key: 'macos',
    label: 'macOS (Homebrew)',
    subtitle: '通过 Homebrew 安装 Git / GraalVM JDK 25 / Maven / Node.js / pnpm',
    script: `# 安装 Homebrew（如已安装可跳过）
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

brew update
brew install git graalvm-jdk@25 maven node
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
    subtitle: '使用 winget 安装 Git / Temurin JDK 25 / Node.js / pnpm',
    script: `winget install --id Git.Git
winget install --id EclipseAdoptium.Temurin.25.JDK
winget install --id OpenJS.NodeJS
npm install -g pnpm`,
    note: '<strong>Maven 提示：</strong>winget 暂未收录 Maven，请手动下载解压并配置环境变量（参考 <a href="https://phoenixnap.com/kb/install-maven-windows" target="_blank" rel="noopener noreferrer">Windows 安装 Maven 指南 ↗</a>）。',
  },
]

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
.de-wrap {
  --de-surface: rgba(255, 255, 255, 0.68);
  --de-surface-sub: rgba(15, 23, 42, 0.032);
  --de-border: rgba(15, 23, 42, 0.09);
  --de-text: #1c1c1e;
  --de-text-muted: #52525b;
  --de-accent: #e05a2b;
  --de-accent-soft: rgba(224, 90, 43, 0.1);
  --de-accent-border: rgba(224, 90, 43, 0.32);

  margin: 16px 0 24px;
  color: var(--de-text);
  font-size: 14px;
  line-height: 1.65;
}

.de-card {
  padding: 20px 22px;
  border-radius: 14px;
  background: var(--de-surface);
  border: 1px solid var(--de-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.de-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}

.de-card-head h3 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: var(--de-text);
}

.de-card-head p {
  margin: 0;
  font-size: 13.5px;
  color: var(--de-text-muted);
}

.de-next-btn {
  padding: 6px 12px;
  border-radius: 9px;
  border: 1px solid var(--de-accent-border);
  background: var(--de-accent-soft);
  color: var(--de-accent);
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.de-chips {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.de-chip {
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--de-surface-sub);
  border: 1px solid var(--de-border);
  font-size: 12px;
  font-weight: 700;
  color: var(--de-text-muted);
  font-family: var(--vp-font-family-mono);
}

.de-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}

.de-tab {
  padding: 7px 14px;
  border-radius: 10px;
  border: 1px solid var(--de-border);
  background: var(--de-surface-sub);
  color: var(--de-text-muted);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.de-tab.is-active {
  background: var(--de-accent-soft);
  border-color: var(--de-accent-border);
  color: var(--de-accent);
}

.de-panel {
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--de-surface-sub);
  border: 1px solid var(--de-border);
}

.de-code-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 8px;
  font-size: 12.5px;
  color: var(--de-text-muted);
}

.de-copy-btn {
  padding: 3px 10px;
  border-radius: 7px;
  border: 1px solid var(--de-accent-border);
  background: var(--de-accent-soft);
  color: var(--de-accent);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}

.de-code {
  margin: 0;
  padding: 12px 14px;
  border-radius: 9px;
  background: var(--de-surface);
  border: 1px solid var(--de-border);
  overflow-x: auto;
  font-size: 12.5px;
  line-height: 1.7;
  font-family: var(--vp-font-family-mono);
  color: var(--de-text);
}

.de-note {
  margin-top: 10px;
  padding: 9px 12px;
  border-radius: 9px;
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.28);
  font-size: 13px;
  color: var(--de-text-muted);
}

.de-note :deep(a) {
  color: var(--de-accent);
  font-weight: 600;
  text-decoration: none;
}

.de-note :deep(a:hover) {
  text-decoration: underline;
}
</style>

<style>
html.dark .de-wrap {
  --de-surface: rgba(255, 255, 255, 0.055);
  --de-surface-sub: rgba(10, 12, 18, 0.36);
  --de-border: rgba(255, 255, 255, 0.09);
  --de-text: #f4f4f6;
  --de-text-muted: #a8a8b3;
  --de-accent: #ff7a45;
  --de-accent-soft: rgba(255, 122, 69, 0.16);
  --de-accent-border: rgba(255, 122, 69, 0.36);
}
</style>
