<template>
  <div class="bbg-wrap vp-raw">
    <!-- API 与授权方式 -->
    <div class="bbg-card">
      <div class="bbg-card-head">
        <div class="bbg-head-copy">
          <h3>BgmApi 与 Token 授权</h3>
          <p>入口：<strong>设置 → 基本设置 → Bangumi</strong>；默认接口 <code>https://api.bgm.tv</code>（自定义需保证接口兼容且可访问）。</p>
        </div>
        <button type="button" class="bbg-copy-btn" @click="copyText('https://api.bgm.tv', 'api')">
          {{ copiedKey === 'api' ? '已复制默认地址' : '复制默认 BgmApi' }}
        </button>
      </div>

      <div class="bbg-tabs">
        <button
          type="button"
          class="bbg-tab"
          :class="{ 'is-active': mode === 'auto' }"
          @click="mode = 'auto'"
        >
          自动获取与续期（推荐）
        </button>
        <button
          type="button"
          class="bbg-tab"
          :class="{ 'is-active': mode === 'manual' }"
          @click="mode = 'manual'"
        >
          手动输入 Token
        </button>
      </div>

      <!-- 自动模式（单根 div + v-show） -->
      <div v-show="mode === 'auto'" class="bbg-panel">
        <ol class="bbg-steps">
          <li>在 <a href="https://bgm.tv/dev/app" target="_blank" rel="noopener noreferrer">Bangumi 开发者平台 ↗</a> 创建应用，获取 <code>App ID</code> 与 <code>App Secret</code>。</li>
          <li>获取方式选「自动获取」并填入 <code>App ID</code>、<code>App Secret</code>。</li>
          <li>填写回调地址（或点刷新按当前访问地址生成），格式 <code>https://你的地址/bgm-oauth-callback</code>（反代子路径需带前缀），并在 Bangumi 应用中配置<strong>完全一致</strong>的回调地址。</li>
          <li>点击「获取授权」完成 OAuth 流程，可通过「查看授权状态」核对账号与有效期，最后<strong>保存设置</strong>。</li>
        </ol>
        <div class="bbg-tip">
          <strong>自动续期：</strong>系统保留 Refresh Token，后台检测到剩余有效期不足 <code>3</code> 天时自动刷新。
        </div>
      </div>

      <!-- 手动模式（单根 div + v-show） -->
      <div v-show="mode === 'manual'" class="bbg-panel">
        <ol class="bbg-steps">
          <li>将获取方式设为「手动输入」。</li>
          <li>前往 <a href="https://next.bgm.tv/demo/access-token" target="_blank" rel="noopener noreferrer">Bangumi Token 页面 ↗</a> 生成 Access Token，粘贴填入并保存设置。</li>
        </ol>
        <div class="bbg-warn">
          手动填入的 Token <strong>不会自动续期</strong>，过期后需重新生成并保存。
        </div>
      </div>
    </div>

    <!-- 自动点格子联动 -->
    <div class="bbg-card">
      <div class="bbg-card-head">
        <div class="bbg-head-copy">
          <h3>与 Emby 自动点格子的关系</h3>
          <p>仅配置 Bangumi Token 不会自动同步观看进度，还需配置 Emby Webhook 触发事件并确保 ANI-RSS 能匹配到对应订阅与集数。</p>
        </div>
        <a href="/config/basic/other#emby-webhook" class="bbg-link-btn">前往配置 Emby Webhook →</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'

const mode = ref('auto')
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
.bbg-wrap {
  --bbg-surface: rgba(255, 255, 255, 0.68);
  --bbg-surface-sub: rgba(15, 23, 42, 0.032);
  --bbg-border: rgba(15, 23, 42, 0.09);
  --bbg-text: #1c1c1e;
  --bbg-text-muted: #52525b;
  --bbg-accent: #e05a2b;
  --bbg-accent-soft: rgba(224, 90, 43, 0.1);
  --bbg-accent-border: rgba(224, 90, 43, 0.32);

  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 16px 0 24px;
  color: var(--bbg-text);
  font-size: 14px;
  line-height: 1.65;
}

.bbg-card {
  padding: 20px 22px;
  border-radius: 16px;
  background: var(--bbg-surface);
  border: 1px solid var(--bbg-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.bbg-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.bbg-head-copy h3 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: var(--bbg-text);
}

.bbg-head-copy p {
  margin: 0;
  font-size: 13.5px;
  color: var(--bbg-text-muted);
}

.bbg-head-copy code,
.bbg-steps code,
.bbg-tip code {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--bbg-accent-soft);
  color: var(--bbg-accent);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
}

.bbg-copy-btn,
.bbg-link-btn {
  padding: 6px 12px;
  border-radius: 9px;
  border: 1px solid var(--bbg-accent-border);
  background: var(--bbg-accent-soft);
  color: var(--bbg-accent);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  white-space: nowrap;
}

.bbg-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin: 14px 0 12px;
}

.bbg-tab {
  padding: 7px 14px;
  border-radius: 10px;
  border: 1px solid var(--bbg-border);
  background: var(--bbg-surface-sub);
  color: var(--bbg-text-muted);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.bbg-tab.is-active {
  background: var(--bbg-accent-soft);
  border-color: var(--bbg-accent-border);
  color: var(--bbg-accent);
}

.bbg-panel {
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--bbg-surface-sub);
  border: 1px solid var(--bbg-border);
}

.bbg-steps {
  margin: 0 0 12px;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 7px;
  font-size: 13.5px;
  color: var(--bbg-text-muted);
}

.bbg-steps a {
  color: var(--bbg-accent);
  font-weight: 600;
  text-decoration: none;
}

.bbg-steps a:hover {
  text-decoration: underline;
}

.bbg-tip {
  padding: 9px 12px;
  border-radius: 9px;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.26);
  font-size: 13px;
  color: var(--bbg-text-muted);
}

.bbg-warn {
  padding: 9px 12px;
  border-radius: 9px;
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.28);
  font-size: 13px;
  color: var(--bbg-text-muted);
}

.bbg-tip strong,
.bbg-warn strong {
  color: var(--bbg-text);
}
</style>

<style>
html.dark .bbg-wrap {
  --bbg-surface: rgba(255, 255, 255, 0.055);
  --bbg-surface-sub: rgba(10, 12, 18, 0.36);
  --bbg-border: rgba(255, 255, 255, 0.09);
  --bbg-text: #f4f4f6;
  --bbg-text-muted: #a8a8b3;
  --bbg-accent: #ff7a45;
  --bbg-accent-soft: rgba(255, 122, 69, 0.16);
  --bbg-accent-border: rgba(255, 122, 69, 0.36);
}
</style>
