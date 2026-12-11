<template>
  <div class="brs-wrap vp-raw">
    <!-- 轮询与过滤 -->
    <div class="brs-card">
      <div class="brs-card-head">
        <h3>RSS 轮询与基础过滤</h3>
        <p>控制检查频率、超时时间以及重复/特殊集数过滤。</p>
      </div>

      <div class="brs-kv-list">
        <div class="brs-kv-row">
          <span class="brs-kv-k">RSS 开关 / 间隔</span>
          <span class="brs-kv-v">总开关关闭后停止定时轮询（保留配置与历史）；间隔最小 <code>10</code> 分钟，订阅较多时不建议过小。</span>
        </div>
        <div id="rss-timeout" class="brs-kv-row">
          <span class="brs-kv-k">RSS 超时</span>
          <span class="brs-kv-v">单次请求超时范围 <code>6–60</code> 秒，网络偏慢时可适当调大并检查代理状态。</span>
        </div>
        <div id="auto-skip" class="brs-kv-row">
          <span class="brs-kv-k">自动跳过</span>
          <span class="brs-kv-v">检测季度目录已存在的集数并跳过。<strong>必须开启自动重命名</strong>，且 Docker 中 ANI-RSS 与下载器挂载路径必须一致。</span>
        </div>
        <div class="brs-kv-row">
          <span class="brs-kv-k">自动跳过 X.5 集</span>
          <span class="brs-kv-v">开启后过滤 <code>12.5</code> 等总集篇；关闭则按 <code>S01E12.5</code> 重命名（不自动映射为 <code>S00E0X</code>，TMDB 刮削跳过）。</span>
        </div>
        <div class="brs-kv-row">
          <span class="brs-kv-k">遗漏检测</span>
          <span class="brs-kv-v">检测最小与最大集数之间是否缺集并发送通知；单次缺集 &gt; <code>10</code> 集视为疑似误判，不触发通知。</span>
        </div>
      </div>
    </div>

    <!-- 完结自动化与摸鱼检测 -->
    <div class="brs-card">
      <div class="brs-card-head">
        <h3>完结自动化与摸鱼检测</h3>
        <p>配合 Bangumi 总集数实现自动停更、归档迁移与断更提醒。</p>
      </div>

      <div class="brs-kv-list">
        <div id="自动禁用订阅" class="brs-kv-row">
          <span class="brs-kv-k">自动禁用订阅</span>
          <span class="brs-kv-v">根据 Bangumi 总集数判断，所有集数下载完成后自动禁用该订阅。</span>
        </div>
        <div id="update-total-episodes" class="brs-kv-row">
          <span class="brs-kv-k">自动更新总集数</span>
          <span class="brs-kv-v">独立于自动禁用，每轮完成后间隔 <code>12</code> 小时检查启用中的订阅。默认仅补全总集数为 <code>0</code> 的条目；开启「强制更新」将按 Bangumi 覆盖已有值。</span>
        </div>
        <div id="completed-migration" class="brs-kv-row">
          <span class="brs-kv-k">订阅完结迁移</span>
          <span class="brs-kv-v">
            在「自动禁用订阅」下开启，支持与 <a href="/config/download/#save-path">下载保存位置</a> 相同的变量：
            <div class="brs-copy-line">
              <code>/Media/已完结番剧/${title}/Season ${season}</code>
              <button type="button" class="brs-copy-btn" @click="copyMigration">
                {{ copied ? '已复制' : '复制' }}
              </button>
            </div>
            需同时满足：全局与订阅均开启迁移、总集数 &gt; <code>0</code>、进度已满且订阅已禁用（剧场版不参与）。Docker 环境下迁移前后路径需对程序与下载器一致可见。
          </span>
        </div>
        <div id="procrastinating" class="brs-kv-row">
          <span class="brs-kv-k">摸鱼检测</span>
          <span class="brs-kv-v">可设 <code>7–365</code> 天，距最近发布超过设定天数即触发通知（默认仅看主 RSS；已完结订阅不再检测）。需在 <a href="/config/notification#notification-status">通知状态</a> 中勾选「摸鱼检测」，建议配合 <a href="#自动禁用订阅">自动禁用订阅</a> 使用。</span>
        </div>
      </div>
    </div>

    <!-- 备用 RSS 与洗版 -->
    <div id="back-rss" class="brs-card">
      <div class="brs-card-head">
        <h3>备用 RSS 与自动洗版</h3>
        <p><strong>默认已开启</strong>：主源更新慢时先用备用源兜底，待主源发布后自动覆盖洗版；同一集存在多条发布时，按发布时间<strong>优先保留最新版本</strong>（如 v2 修正版）。</p>
      </div>

      <div class="brs-mode-grid">
        <div class="brs-mode-card is-rec">
          <div class="brs-mode-top">
            <strong>自动洗版模式</strong>
            <span class="brs-badge">推荐</span>
          </div>
          <ul>
            <li>使用默认重命名模板</li>
            <li><strong>关闭</strong>「多字幕组共存模式」</li>
            <li><strong>开启</strong>「自动删除」</li>
            <li><strong>关闭</strong>「自动跳过」</li>
            <li>推荐使用 qBittorrent（TR / Aria2 兼容性不稳定）</li>
          </ul>
        </div>
        <div class="brs-mode-card">
          <div class="brs-mode-top">
            <strong>多字幕组共存模式</strong>
            <span class="brs-badge is-sub">双版本保留</span>
          </div>
          <ul>
            <li>开启后主 RSS 与备用 RSS 可同时下载保留</li>
            <li>重命名模板中<strong>必须包含</strong> <code>[${subgroup}]</code> 区分文件名</li>
            <li>适合收藏双字幕组版本，不触发相互覆盖</li>
          </ul>
        </div>
      </div>

      <div class="brs-warn">
        <strong>洗版避坑：</strong>ANI-RSS 与下载器的目录映射路径必须一致，否则旧文件（如 MP4）与新文件（如 MKV）扩展名不同时无法自动删除旧视频；Windows 平台若文件被占用可能无法删除。
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'

const copied = ref(false)
let timer = null

async function copyMigration() {
  try {
    await navigator.clipboard.writeText('/Media/已完结番剧/${title}/Season ${season}')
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
.brs-wrap {
  --brs-surface: rgba(255, 255, 255, 0.68);
  --brs-surface-sub: rgba(15, 23, 42, 0.032);
  --brs-border: rgba(15, 23, 42, 0.09);
  --brs-text: #1c1c1e;
  --brs-text-muted: #52525b;
  --brs-accent: #e05a2b;
  --brs-accent-soft: rgba(224, 90, 43, 0.1);
  --brs-accent-border: rgba(224, 90, 43, 0.32);

  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 16px 0 24px;
  color: var(--brs-text);
  font-size: 14px;
  line-height: 1.65;
}

.brs-card {
  padding: 20px 22px;
  border-radius: 16px;
  background: var(--brs-surface);
  border: 1px solid var(--brs-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
  scroll-margin-top: 84px;
}

.brs-card-head {
  margin-bottom: 14px;
}

.brs-card-head h3 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: var(--brs-text);
}

.brs-card-head p {
  margin: 0;
  font-size: 13.5px;
  color: var(--brs-text-muted);
}

.brs-kv-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.brs-kv-row {
  display: grid;
  grid-template-columns: 148px minmax(0, 1fr);
  gap: 12px;
  align-items: baseline;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--brs-surface-sub);
  border: 1px solid var(--brs-border);
  scroll-margin-top: 84px;
}

.brs-kv-k {
  font-size: 13px;
  font-weight: 700;
  color: var(--brs-text);
}

.brs-kv-v {
  font-size: 13px;
  color: var(--brs-text-muted);
}

.brs-kv-v a {
  color: var(--brs-accent);
  font-weight: 600;
  text-decoration: none;
}

.brs-kv-v a:hover {
  text-decoration: underline;
}

.brs-kv-v code,
.brs-mode-card code {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--brs-accent-soft);
  color: var(--brs-accent);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
}

.brs-copy-line {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin: 6px 0;
}

.brs-copy-btn {
  padding: 2px 9px;
  border-radius: 7px;
  border: 1px solid var(--brs-accent-border);
  background: var(--brs-accent-soft);
  color: var(--brs-accent);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}

.brs-mode-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.brs-mode-card {
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--brs-surface-sub);
  border: 1px solid var(--brs-border);
}

.brs-mode-card.is-rec {
  border-color: var(--brs-accent-border);
}

.brs-mode-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.brs-mode-top strong {
  font-size: 14.5px;
  color: var(--brs-text);
}

.brs-badge {
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--brs-accent-soft);
  color: var(--brs-accent);
  font-size: 11px;
  font-weight: 700;
}

.brs-badge.is-sub {
  background: rgba(59, 130, 246, 0.12);
  color: #2563eb;
}

.brs-mode-card ul {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 13px;
  color: var(--brs-text-muted);
}

.brs-warn {
  margin-top: 12px;
  padding: 10px 13px;
  border-radius: 10px;
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.28);
  font-size: 13px;
  color: var(--brs-text-muted);
}

.brs-warn strong {
  color: var(--brs-text);
}

@media (max-width: 740px) {
  .brs-kv-row,
  .brs-mode-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
html.dark .brs-wrap {
  --brs-surface: rgba(255, 255, 255, 0.055);
  --brs-surface-sub: rgba(10, 12, 18, 0.36);
  --brs-border: rgba(255, 255, 255, 0.09);
  --brs-text: #f4f4f6;
  --brs-text-muted: #a8a8b3;
  --brs-accent: #ff7a45;
  --brs-accent-soft: rgba(255, 122, 69, 0.16);
  --brs-accent-border: rgba(255, 122, 69, 0.36);
}

html.dark .brs-badge.is-sub {
  background: rgba(96, 165, 250, 0.16);
  color: #93c5fd;
}
</style>
