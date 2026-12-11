<template>
  <div class="px-wrap vp-raw">
    <!-- 作用范围与协议说明 -->
    <div class="px-card">
      <div class="px-card-head">
        <div class="px-head-copy">
          <h3>代理范围与协议</h3>
          <p>仅影响程序访问外部网站与 API 的网络请求，不会改变本地文件或下载器挂载路径。</p>
        </div>
        <span class="px-warn-pill">仅支持 HTTP 代理</span>
      </div>

      <div class="px-targets">
        <a
          v-for="site in targets"
          :key="site.name"
          :href="site.url"
          target="_blank"
          rel="noopener noreferrer"
          class="px-target-chip"
        >
          <strong>{{ site.name }}</strong>
          <span>{{ site.role }} ↗</span>
        </a>
      </div>

      <div class="px-sub-title">核心配置项</div>
      <div class="px-scene-grid">
        <div class="px-scene-item">
          <strong>主机 / 端口与鉴权</strong>
          <span>填写 HTTP 代理主机 IP 与端口（<code>1–65535</code>），如代理需要认证可填写用户名与密码，否则留空。</span>
        </div>
        <div class="px-scene-item">
          <strong>代理域名列表（按域分流）</strong>
          <span>每行填写一个域名（如 <code>mikanani.me</code>、<code>bgm.tv</code>），仅命中的域名走代理，其余直连。</span>
        </div>
        <div class="px-scene-item">
          <strong>内置连通性测试</strong>
          <span>支持「测试全部」或单独测速常用站点，直观查看 HTTP 状态码与延迟，也支持自定义添加测速地址。</span>
        </div>
        <div class="px-scene-item">
          <strong>常见适用症状</strong>
          <span>RSS 获取超时、SSL 握手异常、DNS 解析失败，或 Bangumi / TMDB / Telegram 无法访问。</span>
        </div>
      </div>

      <div class="px-tip">
        <strong>使用建议：</strong>当所在网络对境外站点不稳定或默认运营商 DNS 频繁报错时，配置代理通常比单纯更换 DNS 更稳定。
      </div>
    </div>
  </div>
</template>

<script setup>
const targets = [
  {name: 'Mikan', role: 'RSS 番剧源', url: 'https://mikanani.me/'},
  {name: 'Bangumi', role: '评分 / 集数 / 点格子', url: 'https://bgm.tv/'},
  {name: 'TMDB', role: '标题 / 元数据刮削', url: 'https://www.themoviedb.org/'},
  {name: 'Telegram', role: '消息通知推送', url: 'https://telegram.org/'},
]
</script>

<style scoped>
.px-wrap {
  --px-surface: rgba(255, 255, 255, 0.68);
  --px-surface-sub: rgba(15, 23, 42, 0.032);
  --px-border: rgba(15, 23, 42, 0.09);
  --px-text: #1c1c1e;
  --px-text-muted: #52525b;
  --px-accent: #e05a2b;
  --px-accent-soft: rgba(224, 90, 43, 0.1);
  --px-accent-border: rgba(224, 90, 43, 0.32);

  margin: 16px 0 24px;
  color: var(--px-text);
  font-size: 14px;
  line-height: 1.65;
}

.px-card {
  padding: 20px 22px;
  border-radius: 14px;
  background: var(--px-surface);
  border: 1px solid var(--px-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.px-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.px-head-copy h3 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: var(--px-text);
}

.px-head-copy p {
  margin: 0;
  font-size: 13.5px;
  color: var(--px-text-muted);
}

.px-warn-pill {
  padding: 4px 11px;
  border-radius: 999px;
  background: rgba(245, 158, 11, 0.14);
  border: 1px solid rgba(245, 158, 11, 0.34);
  color: #d97706;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
}

.px-targets {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 16px;
}

.px-target-chip {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--px-surface-sub);
  border: 1px solid var(--px-border);
  text-decoration: none;
  transition: border-color 0.16s ease;
}

.px-target-chip:hover {
  border-color: var(--px-accent-border);
}

.px-target-chip strong {
  font-size: 13.5px;
  color: var(--px-text);
}

.px-target-chip span {
  font-size: 11.5px;
  color: var(--px-accent);
  font-weight: 600;
}

.px-sub-title {
  margin-bottom: 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--px-text);
}

.px-scene-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 14px;
}

.px-scene-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--px-surface-sub);
  border: 1px solid var(--px-border);
}

.px-scene-item strong {
  font-size: 13px;
  color: var(--px-text);
}

.px-scene-item span {
  font-size: 12.5px;
  color: var(--px-text-muted);
}

.px-scene-item code {
  padding: 1px 5px;
  border-radius: 5px;
  background: var(--px-accent-soft);
  color: var(--px-accent);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
}

.px-tip {
  padding: 10px 13px;
  border-radius: 10px;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.26);
  font-size: 13px;
  color: var(--px-text-muted);
}

.px-tip strong {
  color: var(--px-text);
}

@media (max-width: 760px) {
  .px-targets {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .px-scene-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
html.dark .px-wrap {
  --px-surface: rgba(255, 255, 255, 0.055);
  --px-surface-sub: rgba(10, 12, 18, 0.36);
  --px-border: rgba(255, 255, 255, 0.09);
  --px-text: #f4f4f6;
  --px-text-muted: #a8a8b3;
  --px-accent: #ff7a45;
  --px-accent-soft: rgba(255, 122, 69, 0.16);
  --px-accent-border: rgba(255, 122, 69, 0.36);
}

html.dark .px-warn-pill {
  color: #fbbf24;
}
</style>
