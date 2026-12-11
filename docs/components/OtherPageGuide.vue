<template>
  <div class="op-wrap vp-raw">
    <!-- 推广须知 -->
    <div class="op-notice">
      <span class="op-notice-badge">推广须知</span>
      <p>
        请不要在 <strong>B 站</strong> 或 <strong>中国大陆社交平台</strong> 发布视频 / 文章公开宣传本项目；如确有交流需要，请尽量使用简称 <code>ASS</code>。
      </p>
    </div>

    <!-- 相关文章与友情链接 -->
    <div class="op-card">
      <div class="op-card-head">
        <h3>相关文章与友情链接</h3>
        <p>社区用户撰写的部署实战教程与友好站点。</p>
      </div>

      <div class="op-link-grid">
        <a
          v-for="art in articles"
          :key="art.url"
          :href="art.url"
          target="_blank"
          rel="noopener noreferrer"
          class="op-link-card"
        >
          <span class="op-link-tag">{{ art.tag }}</span>
          <strong>{{ art.title }}</strong>
          <span class="op-link-host">{{ art.host }} ↗</span>
        </a>
      </div>

      <div class="op-friend-row">
        <span class="op-friend-label">友情链接</span>
        <a
          href="https://anibt.net/"
          target="_blank"
          rel="noopener noreferrer"
          class="op-friend-pill"
        >
          ANiBT ↗
        </a>
      </div>
    </div>

    <!-- 贡献者 -->
    <div class="op-card">
      <div class="op-card-head">
        <h3>贡献者</h3>
        <p>感谢每一位为 ANI-RSS 提交代码、修复与文档的社区成员。</p>
      </div>
      <Contributors />
    </div>

    <!-- Sponsors 与爱发电 -->
    <div class="op-card">
      <div class="op-card-head">
        <h3>Sponsors &amp; 爱发电</h3>
        <p>您的每一次 Star ⭐ 和赞助 🎁 都是项目持续维护的动力。</p>
      </div>

      <div class="op-sponsor-box">
        <div class="op-sponsor-top">
          <div class="op-sponsor-brand">
            <img :src="sharonLight" alt="SharonNetworks" class="op-sharon-logo is-light" />
            <img :src="sharonDark" alt="SharonNetworks" class="op-sharon-logo is-dark" />
          </div>
          <div class="op-sponsor-actions">
            <a href="https://sharon.io" target="_blank" rel="noopener noreferrer" class="op-btn is-primary">访问官网 ↗</a>
            <a href="https://t.me/SharonNetwork" target="_blank" rel="noopener noreferrer" class="op-btn">Telegram 群组 ↗</a>
          </div>
        </div>
        <p class="op-sponsor-desc">
          本项目的构建与发布环境由 <strong>SharonNetworks</strong> 提供支持 —— 专注亚太顶级回国优化线路，高带宽、低延迟直连中国大陆，内置高防 DDoS 清洗能力。
        </p>
        <div class="op-perk-grid">
          <div class="op-perk">亚太三网回程优化直连中国大陆</div>
          <div class="op-perk">超大带宽 + 抗攻击清洗服务</div>
          <div class="op-perk">多节点覆盖（港 / 新 / 日 / 台 / 韩）</div>
          <div class="op-perk">高防护高速网络，港/日/新 CDN 即将上线</div>
        </div>
      </div>

      <div class="op-sub-sponsors">
        <div class="op-node-box">
          <div class="op-node-head">
            <strong>NodeSupport</strong>
            <a href="https://github.com/NodeSeekDev/NodeSupport" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
          <iframe
            scrolling="no"
            frameborder="0"
            src="https://support.nodeget.com/page/promotion?id=88"
            class="op-node-iframe"
          />
        </div>

        <div class="op-afdian-box">
          <div class="op-node-head">
            <strong>爱发电赞助</strong>
            <a href="https://ifdian.net/a/wushuo894" target="_blank" rel="noopener noreferrer">前往支持 ↗</a>
          </div>
          <a href="https://ifdian.net/a/wushuo894" target="_blank" rel="noopener noreferrer" class="op-afdian-link">
            <img :src="ifdianLogo" alt="爱发电支持" />
          </a>
          <p>用爱发电，欢迎通过爱发电或 GitHub Star 支持项目持续更新。</p>
        </div>
      </div>
    </div>

    <!-- 免责声明 -->
    <div class="op-card">
      <div class="op-card-head">
        <h3>免责声明</h3>
        <p>使用本项目前请知悉以下技术中立与合规条款。</p>
      </div>

      <div class="op-legal-grid">
        <div class="op-legal-item">
          <strong>项目性质</strong>
          <p>本工具为中立性技术辅助工具，仅抓取互联网公开分享的种子链接并向用户指定下载器（qBittorrent / Transmission / Aria2 等）推送任务，不具备资源存储、分发或内容审查功能。</p>
        </div>
        <div class="op-legal-item">
          <strong>用户责任</strong>
          <ul>
            <li><strong>合法性承诺</strong>：确保下载与使用符合所在地区《著作权法》《网络安全法》等法规，禁止用于盗版或非法传播。</li>
            <li><strong>自担风险</strong>：种子的合法性与安全性由资源提供方负责，用户需自行验证并承担相应风险。</li>
          </ul>
        </div>
        <div class="op-legal-item">
          <strong>开发者免责</strong>
          <ul>
            <li>仅维护工具功能，不参与种子内容控制，亦不保证链接有效性或下载速率。</li>
            <li>不对第三方种子导致的设备损害、数据丢失、法律纠纷，或因网络/源站变动导致的服务中断承担责任；如监管认定违背技术中立原则，开发者保留终止服务的权利。</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import sharonLight from '../image/sharon-networks.webp'
import sharonDark from '../image/sharon-networks-dark.webp'
import ifdianLogo from '../image/support_ifdian.svg'

const articles = [
  {
    tag: 'Docker 实战',
    title: '猫猫博客 Docker 部署 ani-rss 实现自动追番',
    host: 'catcat.blog',
    url: 'https://catcat.blog/docker-ani-rss.html',
  },
  {
    tag: '追番方案',
    title: '自动化追番计划',
    host: 'jinghuashang.cn',
    url: 'http://jinghuashang.cn/posts/8f622332.html',
  },
  {
    tag: '上手体验',
    title: 'ANI-RSS：自动追番新姿势！',
    host: 'himiku.com',
    url: 'https://www.himiku.com/archives/ani-rss.html',
  },
  {
    tag: '保姆级教程',
    title: '彻底解放双手！Ani-RSS + qBittorrent 全自动追番教程',
    host: 'nuan1145.eu.cc',
    url: 'http://www.nuan1145.eu.cc/archives/wei-ming-ming-wen-zhang-75sNBWk0',
  },
]
</script>

<style scoped>
.op-wrap {
  --op-surface: rgba(255, 255, 255, 0.68);
  --op-surface-sub: rgba(15, 23, 42, 0.032);
  --op-border: rgba(15, 23, 42, 0.09);
  --op-text: #1c1c1e;
  --op-text-muted: #52525b;
  --op-accent: #e05a2b;
  --op-accent-soft: rgba(224, 90, 43, 0.1);
  --op-accent-border: rgba(224, 90, 43, 0.32);

  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 16px 0 24px;
  color: var(--op-text);
  font-size: 14px;
  line-height: 1.65;
}

.op-notice {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  padding: 13px 16px;
  border-radius: 14px;
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.3);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.op-notice-badge {
  flex: none;
  padding: 2px 9px;
  border-radius: 999px;
  background: rgba(245, 158, 11, 0.18);
  color: #d97706;
  font-size: 12px;
  font-weight: 700;
}

.op-notice p {
  margin: 0;
  font-size: 13.5px;
  color: var(--op-text);
}

.op-notice code {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--op-accent-soft);
  color: var(--op-accent);
  font-size: 12px;
  font-weight: 700;
  font-family: var(--vp-font-family-mono);
}

.op-card {
  padding: 20px 22px;
  border-radius: 14px;
  background: var(--op-surface);
  border: 1px solid var(--op-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.op-card-head {
  margin-bottom: 14px;
}

.op-card-head h3 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: var(--op-text);
}

.op-card-head p {
  margin: 0;
  font-size: 13.5px;
  color: var(--op-text-muted);
}

.op-link-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 12px;
}

.op-link-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 14px;
  border-radius: 11px;
  background: var(--op-surface-sub);
  border: 1px solid var(--op-border);
  text-decoration: none;
  transition: border-color 0.16s ease;
}

.op-link-card:hover {
  border-color: var(--op-accent-border);
}

.op-link-tag {
  align-self: flex-start;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--op-accent-soft);
  color: var(--op-accent);
  font-size: 11px;
  font-weight: 700;
}

.op-link-card strong {
  font-size: 13.5px;
  color: var(--op-text);
}

.op-link-host {
  font-size: 12px;
  color: var(--op-text-muted);
  font-family: var(--vp-font-family-mono);
}

.op-friend-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 10px;
  border-top: 1px solid var(--op-border);
}

.op-friend-label {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--op-text-muted);
}

.op-friend-pill {
  padding: 4px 12px;
  border-radius: 999px;
  background: var(--op-surface-sub);
  border: 1px solid var(--op-border);
  color: var(--op-accent);
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
}

.op-friend-pill:hover {
  border-color: var(--op-accent-border);
}

.op-sponsor-box {
  padding: 16px;
  border-radius: 12px;
  background: var(--op-surface-sub);
  border: 1px solid var(--op-border);
  margin-bottom: 12px;
}

.op-sponsor-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}

.op-sharon-logo {
  height: 36px;
  width: auto;
  max-width: 240px;
  object-fit: contain;
}

.op-sharon-logo.is-dark {
  display: none;
}

.op-sponsor-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.op-btn {
  padding: 5px 12px;
  border-radius: 8px;
  border: 1px solid var(--op-border);
  background: var(--op-surface);
  color: var(--op-text);
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
}

.op-btn.is-primary {
  background: var(--op-accent-soft);
  border-color: var(--op-accent-border);
  color: var(--op-accent);
}

.op-sponsor-desc {
  margin: 0 0 10px;
  font-size: 13.5px;
  color: var(--op-text-muted);
}

.op-perk-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.op-perk {
  padding: 7px 10px;
  border-radius: 8px;
  background: var(--op-surface);
  border: 1px solid var(--op-border);
  font-size: 12.5px;
  color: var(--op-text-muted);
}

.op-sub-sponsors {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.op-node-box,
.op-afdian-box {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--op-surface-sub);
  border: 1px solid var(--op-border);
}

.op-node-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.op-node-head strong {
  font-size: 14px;
  color: var(--op-text);
}

.op-node-head a {
  color: var(--op-accent);
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
}

.op-node-iframe {
  width: 100%;
  height: 245px;
  border-radius: 8px;
  border: none;
}

.op-afdian-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px;
  border-radius: 10px;
  background: var(--op-surface);
  border: 1px solid var(--op-border);
}

.op-afdian-link img {
  max-height: 52px;
  width: auto;
}

.op-afdian-box p {
  margin: 0;
  font-size: 13px;
  color: var(--op-text-muted);
}

.op-legal-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.op-legal-item {
  padding: 12px 14px;
  border-radius: 11px;
  background: var(--op-surface-sub);
  border: 1px solid var(--op-border);
  font-size: 12.5px;
  color: var(--op-text-muted);
}

.op-legal-item strong {
  display: block;
  margin-bottom: 6px;
  font-size: 13.5px;
  color: var(--op-text);
}

.op-legal-item p {
  margin: 0;
}

.op-legal-item ul {
  margin: 0;
  padding-left: 16px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

@media (max-width: 800px) {
  .op-link-grid,
  .op-perk-grid,
  .op-sub-sponsors,
  .op-legal-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
html.dark .op-wrap {
  --op-surface: rgba(255, 255, 255, 0.055);
  --op-surface-sub: rgba(10, 12, 18, 0.36);
  --op-border: rgba(255, 255, 255, 0.09);
  --op-text: #f4f4f6;
  --op-text-muted: #a8a8b3;
  --op-accent: #ff7a45;
  --op-accent-soft: rgba(255, 122, 69, 0.16);
  --op-accent-border: rgba(255, 122, 69, 0.36);
}

html.dark .op-notice-badge {
  color: #fbbf24;
}

html.dark .op-sharon-logo.is-light {
  display: none;
}

html.dark .op-sharon-logo.is-dark {
  display: block;
}
</style>
