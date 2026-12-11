<template>
  <div class="dbl-wrap vp-raw">
    <!-- 编译命令与产物 -->
    <div class="dbl-card">
      <div class="dbl-card-head">
        <div>
          <h3>Maven 一键打包</h3>
          <p>在项目根目录执行打包命令，出现 <code>BUILD SUCCESS</code> 即表示构建完成。</p>
        </div>
        <a
          href="https://github.com/wushuo894/ani-rss/blob/main/package.sh"
          target="_blank"
          rel="noopener noreferrer"
          class="dbl-link-btn"
        >
          查看 package.sh ↗
        </a>
      </div>

      <div class="dbl-cmd-box">
        <div class="dbl-cmd-head">
          <span>打包命令</span>
          <button
            type="button"
            class="dbl-copy-btn"
            @click="copyText(mvnCmd, 'mvn')"
          >
            {{ copiedKey === 'mvn' ? '已复制' : '复制命令' }}
          </button>
        </div>
        <pre class="dbl-code"><code>{{ mvnCmd }}</code></pre>
      </div>

      <div class="dbl-out-grid">
        <div class="dbl-out-item">
          <code>ani-rss-application/target/ani-rss.jar</code>
          <span>跨平台可执行 JAR 包</span>
        </div>
        <div class="dbl-out-item">
          <code>ani-rss-application/target/ani-rss.exe</code>
          <span>Windows 启动器</span>
        </div>
      </div>
    </div>

    <!-- Windows 环境变量须知 -->
    <div class="dbl-card">
      <div class="dbl-card-head">
        <div>
          <h3>Windows 编译环境须知</h3>
          <p>构建脚本依赖 Unix/GNU 工具；macOS 与 Linux 用户可忽略此项。</p>
        </div>
        <button
          type="button"
          class="dbl-copy-btn"
          @click="copyText(winPaths, 'win')"
        >
          {{ copiedKey === 'win' ? '已复制路径' : '复制 PATH 列表' }}
        </button>
      </div>
      <p class="dbl-sub">请将以下 Git 自带工具路径加入系统环境变量 <code>PATH</code>：</p>
      <pre class="dbl-code"><code>{{ winPaths }}</code></pre>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'

const mvnCmd = 'mvn -B package -DskipTests --file pom.xml'
const winPaths = `C:\\Program Files\\Git\\bin
C:\\Program Files\\Git\\usr\\bin
C:\\Program Files\\Git\\mingw64\\bin`

const copiedKey = ref('')
let timer = null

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
.dbl-wrap {
  --dbl-surface: rgba(255, 255, 255, 0.68);
  --dbl-surface-sub: rgba(15, 23, 42, 0.032);
  --dbl-border: rgba(15, 23, 42, 0.09);
  --dbl-text: #1c1c1e;
  --dbl-text-muted: #52525b;
  --dbl-accent: #e05a2b;
  --dbl-accent-soft: rgba(224, 90, 43, 0.1);
  --dbl-accent-border: rgba(224, 90, 43, 0.32);

  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 16px 0 24px;
  color: var(--dbl-text);
  font-size: 14px;
  line-height: 1.65;
}

.dbl-card {
  padding: 20px 22px;
  border-radius: 14px;
  background: var(--dbl-surface);
  border: 1px solid var(--dbl-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.dbl-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}

.dbl-card-head h3 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: var(--dbl-text);
}

.dbl-card-head p,
.dbl-sub {
  margin: 0;
  font-size: 13.5px;
  color: var(--dbl-text-muted);
}

.dbl-sub {
  margin-bottom: 8px;
}

.dbl-card-head code,
.dbl-sub code {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--dbl-accent-soft);
  color: var(--dbl-accent);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
}

.dbl-link-btn,
.dbl-copy-btn {
  padding: 5px 11px;
  border-radius: 8px;
  border: 1px solid var(--dbl-accent-border);
  background: var(--dbl-accent-soft);
  color: var(--dbl-accent);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  white-space: nowrap;
}

.dbl-cmd-box {
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--dbl-surface-sub);
  border: 1px solid var(--dbl-accent-border);
  margin-bottom: 12px;
}

.dbl-cmd-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--dbl-text-muted);
}

.dbl-code {
  margin: 0;
  padding: 10px 12px;
  border-radius: 9px;
  background: var(--dbl-surface);
  border: 1px solid var(--dbl-border);
  overflow-x: auto;
  font-size: 12.5px;
  line-height: 1.65;
  font-family: var(--vp-font-family-mono);
  color: var(--dbl-text);
}

.dbl-out-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.dbl-out-item {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--dbl-surface-sub);
  border: 1px solid var(--dbl-border);
}

.dbl-out-item code {
  color: var(--dbl-accent);
  font-size: 12px;
  font-weight: 700;
  font-family: var(--vp-font-family-mono);
  word-break: break-all;
}

.dbl-out-item span {
  font-size: 12.5px;
  color: var(--dbl-text-muted);
}

@media (max-width: 720px) {
  .dbl-out-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
html.dark .dbl-wrap {
  --dbl-surface: rgba(255, 255, 255, 0.055);
  --dbl-surface-sub: rgba(10, 12, 18, 0.36);
  --dbl-border: rgba(255, 255, 255, 0.09);
  --dbl-text: #f4f4f6;
  --dbl-text-muted: #a8a8b3;
  --dbl-accent: #ff7a45;
  --dbl-accent-soft: rgba(255, 122, 69, 0.16);
  --dbl-accent-border: rgba(255, 122, 69, 0.36);
}
</style>
