<template>
  <div class="ds-wrap vp-raw">
    <div class="ds-card">
      <div class="ds-card-head">
        <div>
          <h3>前后端联调启动步骤</h3>
          <p>后端默认监听 <code>7789</code>，前端 Vite 开发服务器监听 <code>37789</code> 并代理 API。</p>
        </div>
        <a href="/dev/build" class="ds-next-btn">下一步：本地编译 →</a>
      </div>

      <div class="ds-steps">
        <div class="ds-step">
          <span class="ds-num">1</span>
          <div class="ds-body">
            <strong>确认端口无冲突</strong>
            <p>若本机已运行 <code>ani-rss</code> 正式实例并占用 <code>7789</code> 端口，请先停止；无冲突可跳过。</p>
          </div>
        </div>

        <div class="ds-step">
          <span class="ds-num">2</span>
          <div class="ds-body">
            <strong>启动后端服务</strong>
            <p>使用 <a href="https://www.jetbrains.com/idea/" target="_blank" rel="noopener noreferrer">IntelliJ IDEA ↗</a> 打开项目，定位 <code>ani-rss-application/src/main/java/ani/rss/AniRssApplication.java</code> 并以 Debug 模式启动。</p>
          </div>
        </div>

        <div class="ds-step">
          <span class="ds-num">3</span>
          <div class="ds-body">
            <div class="ds-body-head">
              <strong>启动前端开发服务器</strong>
              <button type="button" class="ds-copy-btn" @click="copyCmd">
                {{ copied ? '已复制' : '复制命令' }}
              </button>
            </div>
            <pre class="ds-code"><code>{{ devCmd }}</code></pre>
          </div>
        </div>

        <div class="ds-step">
          <span class="ds-num">4</span>
          <div class="ds-body">
            <strong>打开浏览器开始开发</strong>
            <p>访问 <code>http://127.0.0.1:37789</code> 即可实时热更新调试前端与后端接口。</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'

const devCmd = `cd ani-rss-ui
pnpm install
pnpm dev`

const copied = ref(false)
let timer = null

async function copyCmd() {
  try {
    await navigator.clipboard.writeText(devCmd)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => {
      copied.value = false
    }, 1500)
  } catch {
    // 忽略不支持剪贴板的环境
  }
}
</script>

<style scoped>
.ds-wrap {
  --ds-surface: rgba(255, 255, 255, 0.68);
  --ds-surface-sub: rgba(15, 23, 42, 0.032);
  --ds-border: rgba(15, 23, 42, 0.09);
  --ds-text: #1c1c1e;
  --ds-text-muted: #52525b;
  --ds-accent: #e05a2b;
  --ds-accent-soft: rgba(224, 90, 43, 0.1);
  --ds-accent-border: rgba(224, 90, 43, 0.32);

  margin: 16px 0 24px;
  color: var(--ds-text);
  font-size: 14px;
  line-height: 1.65;
}

.ds-card {
  padding: 20px 22px;
  border-radius: 14px;
  background: var(--ds-surface);
  border: 1px solid var(--ds-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.ds-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.ds-card-head h3 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: var(--ds-text);
}

.ds-card-head p {
  margin: 0;
  font-size: 13.5px;
  color: var(--ds-text-muted);
}

.ds-card-head code,
.ds-body p code {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--ds-accent-soft);
  color: var(--ds-accent);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
  word-break: break-all;
}

.ds-next-btn {
  padding: 6px 12px;
  border-radius: 9px;
  border: 1px solid var(--ds-accent-border);
  background: var(--ds-accent-soft);
  color: var(--ds-accent);
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.ds-steps {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ds-step {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 11px;
  background: var(--ds-surface-sub);
  border: 1px solid var(--ds-border);
}

.ds-num {
  flex: none;
  width: 24px;
  height: 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: var(--ds-accent-soft);
  border: 1px solid var(--ds-accent-border);
  color: var(--ds-accent);
  font-size: 12px;
  font-weight: 700;
  font-family: var(--vp-font-family-mono);
}

.ds-body {
  flex: 1;
  min-width: 0;
}

.ds-body-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}

.ds-body strong {
  font-size: 14px;
  color: var(--ds-text);
}

.ds-body p {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--ds-text-muted);
}

.ds-body a {
  color: var(--ds-accent);
  font-weight: 600;
  text-decoration: none;
}

.ds-body a:hover {
  text-decoration: underline;
}

.ds-copy-btn {
  padding: 3px 10px;
  border-radius: 7px;
  border: 1px solid var(--ds-accent-border);
  background: var(--ds-accent-soft);
  color: var(--ds-accent);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}

.ds-code {
  margin: 0;
  padding: 10px 12px;
  border-radius: 9px;
  background: var(--ds-surface);
  border: 1px solid var(--ds-border);
  overflow-x: auto;
  font-size: 12.5px;
  line-height: 1.65;
  font-family: var(--vp-font-family-mono);
  color: var(--ds-text);
}
</style>

<style>
html.dark .ds-wrap {
  --ds-surface: rgba(255, 255, 255, 0.055);
  --ds-surface-sub: rgba(10, 12, 18, 0.36);
  --ds-border: rgba(255, 255, 255, 0.09);
  --ds-text: #f4f4f6;
  --ds-text-muted: #a8a8b3;
  --ds-accent: #ff7a45;
  --ds-accent-soft: rgba(255, 122, 69, 0.16);
  --ds-accent-border: rgba(255, 122, 69, 0.36);
}
</style>
