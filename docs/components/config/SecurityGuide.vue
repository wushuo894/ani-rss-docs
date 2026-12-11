<template>
  <div class="sec-wrap vp-raw">
    <!-- 账号与会话控制 -->
    <div class="sec-card">
      <div class="sec-card-head">
        <h3>账号、会话与访问控制</h3>
        <p>服务暴露在局域网、公网或反代后，请务必先修改默认账号密码。</p>
      </div>

      <div class="sec-kv-list">
        <div class="sec-kv-row">
          <span class="sec-kv-k">登录有效期</span>
          <span class="sec-kv-v">单位小时，超时后需重新登录。家庭内网可设较长，公网或多人共用建议缩短。</span>
        </div>
        <div class="sec-kv-row">
          <span class="sec-kv-k">IP 校验</span>
          <span class="sec-kv-v">客户端 IP 变化时自动失效当前会话，可防 Token 泄露复用；移动网络或出口 IP 频繁切换时可能易掉登录。</span>
        </div>
        <div class="sec-kv-row">
          <span class="sec-kv-k">禁止多端登录</span>
          <span class="sec-kv-v">新设备登录将顶掉其他设备已有会话，仅保留单一活动会话。</span>
        </div>
        <div class="sec-kv-row">
          <span class="sec-kv-k">禁止公网访问</span>
          <span class="sec-kv-v">按识别到的客户端 IP 拦截外网访问（同时作用于页面与 API）；反向代理部署请先正确配置 <a href="#trusted-proxy">信任的反代 IP</a>。</span>
        </div>
        <div class="sec-kv-row">
          <span class="sec-kv-k">限制尝试次数</span>
          <span class="sec-kv-v">限制反复试错账号密码的登录请求，降低爆破风险。</span>
        </div>
        <div class="sec-kv-row">
          <span class="sec-kv-k">允许跨域（CORS）</span>
          <span class="sec-kv-v">供前后端分离或第三方网页跨域接入；开启后<strong>仍需正常通过接口鉴权</strong>。</span>
        </div>
      </div>
    </div>

    <!-- IP 白名单与信任的反代 IP -->
    <div class="sec-card">
      <div class="sec-card-head">
        <h3>IP 白名单与反向代理</h3>
        <p>控制免登录放行来源，以及反向代理下真实客户端 IP 的识别规则。</p>
      </div>

      <div class="sec-two-col">
        <div class="sec-box">
          <div class="sec-box-head">
            <strong>IP 白名单（免登录校验）</strong>
            <button type="button" class="sec-copy-btn" @click="copyWhitelist">
              {{ copied ? '已复制' : '复制示例' }}
            </button>
          </div>
          <p>支持单 IP、通配符、CIDR 网段及 IP 区间，适合本机回环、可信内网段或自动化脚本来源：</p>
          <pre class="sec-code"><code>{{ whitelistSample }}</code></pre>
        </div>

        <div id="trusted-proxy" class="sec-box">
          <div class="sec-box-head">
            <strong>信任的反代 IP</strong>
            <span class="sec-tag">Nginx / Caddy / Traefik</span>
          </div>
          <p>当请求来自信任列表中的反代 IP 时，程序读取 HTTP 头 <code>X-Forwarded-For</code> 获取真实用户 IP；不在列表内则直接使用连接远程 IP，防止伪造请求头。</p>
          <div class="sec-warn">
            <strong>注意：</strong>仅填写明确可信的反代服务器 IP，切勿将不可信地址加入信任列表。
          </div>
        </div>
      </div>
    </div>

    <!-- API Key -->
    <div id="api-key" class="sec-card">
      <div class="sec-card-head">
        <h3>API Key</h3>
        <p>用于第三方工具调用受保护接口的鉴权凭证，请像密码一样妥善保管，避免出现在截图、日志或公开配置中。</p>
      </div>

      <div class="sec-chips">
        <span class="sec-chip">第三方脚本与自动化联动</span>
        <span class="sec-chip">Emby Webhook</span>
        <span class="sec-chip">ICS 日历订阅</span>
        <span class="sec-chip">MCP 工具接入</span>
      </div>

      <div class="sec-warn">
        <strong>重置影响：</strong>在页面重新生成 API Key 后，所有使用旧 Key 的浏览器扩展、脚本、ICS 日历与 Webhook 都需要同步更新。
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'

const whitelistSample = `127.0.0.1
192.168.5.*
192.168.*.*
192.168.5.0/24
192.165.5.10-192.165.5.254`

const copied = ref(false)
let timer = null

async function copyWhitelist() {
  try {
    await navigator.clipboard.writeText(whitelistSample)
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
.sec-wrap {
  --sec-surface: rgba(255, 255, 255, 0.68);
  --sec-surface-sub: rgba(15, 23, 42, 0.032);
  --sec-border: rgba(15, 23, 42, 0.09);
  --sec-text: #1c1c1e;
  --sec-text-muted: #52525b;
  --sec-accent: #e05a2b;
  --sec-accent-soft: rgba(224, 90, 43, 0.1);
  --sec-accent-border: rgba(224, 90, 43, 0.32);

  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 16px 0 24px;
  color: var(--sec-text);
  font-size: 14px;
  line-height: 1.65;
}

.sec-card {
  padding: 20px 22px;
  border-radius: 14px;
  background: var(--sec-surface);
  border: 1px solid var(--sec-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
  scroll-margin-top: 84px;
}

.sec-card-head {
  margin-bottom: 14px;
}

.sec-card-head h3 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: var(--sec-text);
}

.sec-card-head p {
  margin: 0;
  font-size: 13.5px;
  color: var(--sec-text-muted);
}

.sec-kv-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sec-kv-row {
  display: grid;
  grid-template-columns: 148px minmax(0, 1fr);
  gap: 12px;
  align-items: baseline;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--sec-surface-sub);
  border: 1px solid var(--sec-border);
}

.sec-kv-k {
  font-size: 13px;
  font-weight: 700;
  color: var(--sec-text);
}

.sec-kv-v {
  font-size: 13px;
  color: var(--sec-text-muted);
}

.sec-kv-v a {
  color: var(--sec-accent);
  font-weight: 600;
  text-decoration: none;
}

.sec-kv-v a:hover {
  text-decoration: underline;
}

.sec-two-col {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.sec-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--sec-surface-sub);
  border: 1px solid var(--sec-border);
  scroll-margin-top: 84px;
}

.sec-box-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.sec-box-head strong {
  font-size: 14px;
  color: var(--sec-text);
}

.sec-box p {
  margin: 0;
  font-size: 13px;
  color: var(--sec-text-muted);
}

.sec-box p code {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--sec-accent-soft);
  color: var(--sec-accent);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
}

.sec-tag {
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(59, 130, 246, 0.12);
  color: #2563eb;
  font-size: 11px;
  font-weight: 700;
}

.sec-copy-btn {
  padding: 3px 10px;
  border-radius: 7px;
  border: 1px solid var(--sec-accent-border);
  background: var(--sec-accent-soft);
  color: var(--sec-accent);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}

.sec-code {
  margin: 0;
  padding: 10px 12px;
  border-radius: 9px;
  background: var(--sec-surface);
  border: 1px solid var(--sec-border);
  overflow-x: auto;
  font-size: 12px;
  line-height: 1.65;
  font-family: var(--vp-font-family-mono);
  color: var(--sec-text-muted);
}

.sec-chips {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}

.sec-chip {
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--sec-surface-sub);
  border: 1px solid var(--sec-border);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sec-text-muted);
}

.sec-warn {
  padding: 10px 13px;
  border-radius: 10px;
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.28);
  font-size: 13px;
  color: var(--sec-text-muted);
}

.sec-warn strong {
  color: var(--sec-text);
}

@media (max-width: 740px) {
  .sec-kv-row,
  .sec-two-col {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
html.dark .sec-wrap {
  --sec-surface: rgba(255, 255, 255, 0.055);
  --sec-surface-sub: rgba(10, 12, 18, 0.36);
  --sec-border: rgba(255, 255, 255, 0.09);
  --sec-text: #f4f4f6;
  --sec-text-muted: #a8a8b3;
  --sec-accent: #ff7a45;
  --sec-accent-soft: rgba(255, 122, 69, 0.16);
  --sec-accent-border: rgba(255, 122, 69, 0.36);
}

html.dark .sec-tag {
  background: rgba(96, 165, 250, 0.16);
  color: #93c5fd;
}
</style>
