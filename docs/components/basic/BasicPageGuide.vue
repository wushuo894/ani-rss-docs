<template>
  <div class="bp-wrap vp-raw">
    <!-- 显示与交互偏好 -->
    <div class="bp-card">
      <div class="bp-card-head">
        <div class="bp-head-copy">
          <h3>显示与交互偏好</h3>
          <p>支持按浏览器独立保存本地显示偏好，排序与自定义注入随服务端配置同步。</p>
        </div>
        <div class="bp-legend">
          <span class="bp-scope is-local">浏览器本地</span>
          <span class="bp-scope is-server">服务端同步</span>
        </div>
      </div>

      <div class="bp-kv-list">
        <div class="bp-kv-row">
          <div class="bp-kv-k">
            <span>按星期展示</span>
            <span class="bp-scope is-local">本地</span>
          </div>
          <span class="bp-kv-v">优先展示今天所在的星期，方便按播出节奏快速查看今日更新。</span>
        </div>
        <div class="bp-kv-row">
          <div class="bp-kv-k">
            <span>显示评分</span>
            <span class="bp-scope is-local">本地</span>
          </div>
          <span class="bp-kv-v">在卡片上展示 <a href="https://bgm.tv/" target="_blank" rel="noopener noreferrer">Bangumi</a> 评分；尚未同步或暂无评分的条目自动隐藏。</span>
        </div>
        <div class="bp-kv-row">
          <div class="bp-kv-k">
            <span>外观与主题色</span>
            <span class="bp-scope is-local">本地</span>
          </div>
          <span class="bp-kv-v">支持自动、浅色、深色模式，并可通过主题色选择器自定义界面主色；内置<strong>圣诞雪花效果</strong>（支持「自动 <code>12/01 - 01/01</code>」「始终开启」「关闭」）。</span>
        </div>
        <div class="bp-kv-row">
          <div class="bp-kv-k">
            <span>排序</span>
            <span class="bp-scope is-server">服务端</span>
          </div>
          <span class="bp-kv-v">订阅列表支持按 <strong>Bangumi 评分</strong>、<strong>拼音</strong> 或 <strong>更新时间</strong> 排序。</span>
        </div>
        <div id="cover-click" class="bp-kv-row">
          <div class="bp-kv-k">
            <span>点击封面</span>
            <span class="bp-scope is-local">本地</span>
          </div>
          <span class="bp-kv-v">可选「编辑订阅（默认）」「视频列表」或「编辑封面」，也可随时通过封面菜单打开视频列表（详见 <a href="/play">视频播放</a>）。</span>
        </div>
        <div class="bp-kv-row">
          <div class="bp-kv-k">
            <span>启动页 / 宽度 / 更新时间</span>
            <span class="bp-scope is-local">本地</span>
          </div>
          <span class="bp-kv-v">可设默认进入「首页」或「订阅页」；<strong>最大内容宽度</strong>单位像素（最小 <code>1200</code>）；<strong>显示更新时间</strong>在卡片展示最近下载时间。</span>
        </div>
      </div>

      <div class="bp-note">
        <strong>保存范围说明：</strong>标有「本地」的偏好存在当前浏览器中，更换浏览器或清缓存不会自动同步。
      </div>
    </div>

    <!-- 进阶页面定制 -->
    <div class="bp-card">
      <div class="bp-card-head">
        <div class="bp-head-copy">
          <h3>自定义样式、脚本与第三方 WebUI</h3>
          <p>仅影响前端展示与交互，不会改动后台订阅、下载或重命名逻辑。</p>
        </div>
      </div>

      <div class="bp-custom-grid">
        <div class="bp-custom-item is-wide">
          <div class="bp-custom-top">
            <strong>在线主题</strong>
            <span class="bp-scope is-server">服务端 · 一键应用</span>
          </div>
          <p>内置在线主题库，支持按标签筛选、搜索、查看作者并一键切换主题（无需手动复制粘贴 CSS）；也支持随时恢复默认主题。</p>
          <div class="bp-link-row">
            <a href="https://github.com/wushuo894/ani-rss-css" target="_blank" rel="noopener noreferrer">官方主题仓库 ↗</a>
            <a href="https://zzzwannasleep.github.io/ani-rss-themes" target="_blank" rel="noopener noreferrer">社区主题站 ↗</a>
          </div>
        </div>

        <div class="bp-custom-item">
          <div class="bp-custom-top">
            <strong>自定义 CSS</strong>
            <span class="bp-scope is-server">服务端</span>
          </div>
          <p>支持在内置代码编辑器中微调卡片布局、字号间距或覆盖主题样式。</p>
        </div>

        <div class="bp-custom-item">
          <div class="bp-custom-top">
            <strong>自定义 JavaScript</strong>
            <span class="bp-scope is-server">服务端</span>
          </div>
          <p>在「自定义 → JavaScript」填写页面加载时执行的扩展脚本，用于增强前端交互体验。</p>
        </div>

        <div id="webui" class="bp-custom-item is-wide">
          <div class="bp-custom-top">
            <strong>第三方 WebUI</strong>
            <span class="bp-scope is-server">覆盖默认前端</span>
          </div>
          <p>上传第三方静态前端 ZIP 包即可覆盖内置默认界面；支持一键恢复默认前端。</p>
          <div class="bp-link-row">
            <a href="/dev/webui">第三方 WebUI 制作标准与指南 →</a>
            <a href="https://zzzwannasleep.github.io/ani-rss-themes/webui" target="_blank" rel="noopener noreferrer">第三方 WebUI 推荐 ↗</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bp-wrap {
  --bp-surface: rgba(255, 255, 255, 0.68);
  --bp-surface-sub: rgba(15, 23, 42, 0.032);
  --bp-border: rgba(15, 23, 42, 0.09);
  --bp-text: #1c1c1e;
  --bp-text-muted: #52525b;
  --bp-accent: #e05a2b;
  --bp-accent-soft: rgba(224, 90, 43, 0.1);
  --bp-accent-border: rgba(224, 90, 43, 0.32);

  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 16px 0 24px;
  color: var(--bp-text);
  font-size: 14px;
  line-height: 1.65;
}

.bp-card {
  padding: 20px 22px;
  border-radius: 16px;
  background: var(--bp-surface);
  border: 1px solid var(--bp-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
  scroll-margin-top: 84px;
}

.bp-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.bp-head-copy h3 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: var(--bp-text);
}

.bp-head-copy p {
  margin: 0;
  font-size: 13.5px;
  color: var(--bp-text-muted);
}

.bp-legend {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.bp-scope {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
}

.bp-scope.is-local {
  background: rgba(59, 130, 246, 0.12);
  color: #2563eb;
}

.bp-scope.is-server {
  background: var(--bp-accent-soft);
  color: var(--bp-accent);
}

.bp-kv-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.bp-kv-row {
  display: grid;
  grid-template-columns: 165px minmax(0, 1fr);
  gap: 12px;
  align-items: baseline;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--bp-surface-sub);
  border: 1px solid var(--bp-border);
  scroll-margin-top: 84px;
}

.bp-kv-k {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  font-size: 13px;
  font-weight: 700;
  color: var(--bp-text);
}

.bp-kv-v {
  font-size: 13px;
  color: var(--bp-text-muted);
}

.bp-kv-v a,
.bp-link-row a {
  color: var(--bp-accent);
  font-weight: 600;
  text-decoration: none;
}

.bp-kv-v a:hover,
.bp-link-row a:hover {
  text-decoration: underline;
}

.bp-kv-v code {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--bp-accent-soft);
  color: var(--bp-accent);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
}

.bp-note {
  margin-top: 12px;
  padding: 10px 13px;
  border-radius: 10px;
  background: rgba(59, 130, 246, 0.08);
  border: 1px solid rgba(59, 130, 246, 0.22);
  font-size: 13px;
  color: var(--bp-text-muted);
}

.bp-note strong {
  color: var(--bp-text);
}

.bp-custom-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.bp-custom-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--bp-surface-sub);
  border: 1px solid var(--bp-border);
  scroll-margin-top: 84px;
}

.bp-custom-item.is-wide {
  grid-column: 1 / -1;
}

.bp-custom-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.bp-custom-top strong {
  font-size: 14.5px;
  color: var(--bp-text);
}

.bp-custom-item p {
  margin: 0;
  font-size: 13px;
  color: var(--bp-text-muted);
}

.bp-link-row {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  font-size: 13px;
}

@media (max-width: 720px) {
  .bp-kv-row {
    grid-template-columns: 1fr;
    gap: 6px;
  }

  .bp-custom-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
html.dark .bp-wrap {
  --bp-surface: rgba(255, 255, 255, 0.055);
  --bp-surface-sub: rgba(10, 12, 18, 0.36);
  --bp-border: rgba(255, 255, 255, 0.09);
  --bp-text: #f4f4f6;
  --bp-text-muted: #a8a8b3;
  --bp-accent: #ff7a45;
  --bp-accent-soft: rgba(255, 122, 69, 0.16);
  --bp-accent-border: rgba(255, 122, 69, 0.36);
}

html.dark .bp-scope.is-local {
  background: rgba(96, 165, 250, 0.16);
  color: #93c5fd;
}
</style>
