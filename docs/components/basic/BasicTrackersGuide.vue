<template>
  <div class="bt-wrap vp-raw">
    <div class="bt-card">
      <div class="bt-card-head">
        <h3>自动更新下载器 Trackers</h3>
        <p>支持开启「<strong>每天 1:00 自动更新</strong>」定期同步公网 Tracker 列表到下载器，加快冷门资源与跨网环境的 Peer 发现效率。</p>
      </div>

      <div class="bt-chips">
        <span class="bt-chip">冷门资源 Peer 较少</span>
        <span class="bt-chip">跨地区网络连通性一般</span>
        <span class="bt-chip">提升公网 Tracker 发现效率</span>
      </div>

      <div class="bt-url-box">
        <div class="bt-url-head">
          <span>低性能设备推荐精简列表</span>
          <button type="button" class="bt-copy-btn" @click="copyUrl">
            {{ copied ? '已复制' : '复制地址' }}
          </button>
        </div>
        <code class="bt-url-code">https://cf.trackerslist.com/best.txt</code>
      </div>

      <div class="bt-warn">
        <strong>注意：</strong>暂不支持 <strong>Transmission</strong>；Tracker 并非越多越好，列表过大会增加请求与连接开销，低性能机器建议仅保留上方精简列表。
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'

const copied = ref(false)
let timer = null

async function copyUrl() {
  try {
    await navigator.clipboard.writeText('https://cf.trackerslist.com/best.txt')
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
.bt-wrap {
  --bt-surface: var(--ani-doc-surface);
  --bt-surface-sub: var(--ani-doc-surface-sub);
  --bt-border: var(--ani-doc-border);
  --bt-text: var(--ani-doc-text);
  --bt-text-muted: var(--ani-doc-text-muted);
  --bt-accent: var(--ani-doc-accent);
  --bt-accent-soft: var(--ani-doc-accent-soft);
  --bt-accent-border: var(--ani-doc-accent-border);

  margin: 16px 0 24px;
  color: var(--bt-text);
  font-size: 14px;
  line-height: 1.65;
}

.bt-card {
  padding: var(--ani-doc-card-padding, 20px 22px);
  border-radius: var(--ani-doc-card-radius, 14px);
  background: var(--bt-surface);
  border: 1px solid var(--bt-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.bt-card-head {
  margin-bottom: 12px;
}

.bt-card-head h3 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: var(--bt-text);
}

.bt-card-head p {
  margin: 0;
  font-size: 13.5px;
  color: var(--bt-text-muted);
}

.bt-chips {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.bt-chip {
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--bt-surface-sub);
  border: 1px solid var(--bt-border);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--bt-text-muted);
}

.bt-url-box {
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--bt-surface-sub);
  border: 1px solid var(--bt-accent-border);
  margin-bottom: 12px;
}

.bt-url-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 6px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--bt-text-muted);
}

.bt-copy-btn {
  padding: 3px 10px;
  border-radius: 7px;
  border: 1px solid var(--bt-accent-border);
  background: var(--bt-accent-soft);
  color: var(--bt-accent);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}

.bt-url-code {
  display: block;
  font-size: 13px;
  color: var(--bt-accent);
  font-family: var(--vp-font-family-mono);
  word-break: break-all;
}

.bt-warn {
  padding: 10px 13px;
  border-radius: 10px;
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.28);
  font-size: 13px;
  color: var(--bt-text-muted);
}

.bt-warn strong {
  color: var(--bt-text);
}
</style>
