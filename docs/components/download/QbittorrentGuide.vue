<template>
  <div class="qb-wrap vp-raw">
    <!-- 限速与做种策略 -->
    <div class="qb-card">
      <div class="qb-card-head">
        <div class="qb-head-copy">
          <h3>限速与做种策略</h3>
          <p>覆盖 qBittorrent 单任务带宽与保种规则；对分享率、总做种时长与非活跃时长，统一约定 <code>-1</code> 为禁用、<code>-2</code> 为沿用 qBittorrent 全局设置。</p>
        </div>
      </div>

      <div class="qb-kv-list">
        <div class="qb-kv-row">
          <span class="qb-kv-k">下载速度限制</span>
          <span class="qb-kv-v">单位 <code>kiB/s</code>，控制单任务最大下行带宽，避免高峰期占满局域网带宽。</span>
        </div>
        <div class="qb-kv-row">
          <span class="qb-kv-k">上传速度限制</span>
          <span class="qb-kv-v">单位 <code>kiB/s</code>，控制做种时的最大上行速度。</span>
        </div>
        <div class="qb-kv-row">
          <span class="qb-kv-k">分享率</span>
          <span class="qb-kv-v">覆盖单任务分享率上限（<code>-1</code> 禁用 / <code>-2</code> 全局），达标后动作以 qBittorrent 策略为准。</span>
        </div>
        <div class="qb-kv-row">
          <span class="qb-kv-k">总做种时长</span>
          <span class="qb-kv-v">单位 <code>分钟</code>（<code>-1</code> 禁用 / <code>-2</code> 全局），统一限制单任务最长保种时间。</span>
        </div>
        <div class="qb-kv-row">
          <span class="qb-kv-k">非活跃时长</span>
          <span class="qb-kv-v">单位 <code>分钟</code>（<code>-1</code> 禁用 / <code>-2</code> 全局），长时间无上传/下载/连接活动时按阈值处理。</span>
        </div>
      </div>
    </div>

    <!-- 内容布局 -->
    <div class="qb-card">
      <div class="qb-card-head">
        <div class="qb-head-copy">
          <h3>内容布局</h3>
          <p>决定添加普通订阅与合集任务时如何组织种子内的目录结构。</p>
        </div>
      </div>
      <div class="qb-layout-grid">
        <div class="qb-layout-item">
          <strong>原始</strong>
          <span>保留种子本身的原始目录结构。</span>
        </div>
        <div class="qb-layout-item">
          <strong>创建子文件夹</strong>
          <span>始终为任务额外创建一层子文件夹。</span>
        </div>
        <div class="qb-layout-item">
          <strong>不创建子文件夹</strong>
          <span>不额外创建子文件夹，文件直接落入目标目录。</span>
        </div>
      </div>
    </div>

    <!-- qB 临时保存路径 -->
    <div class="qb-card">
      <div class="qb-card-head">
        <div class="qb-head-copy">
          <h3>qB 保存路径（临时下载位置）</h3>
          <p>开启后会先下载到 qBittorrent 配置的临时目录，下载完成后仍归档到 ANI-RSS 设定的最终保存位置。</p>
        </div>
      </div>
      <div class="qb-warn">
        <strong>使用前提：</strong>请务必先在 qBittorrent 内开启并正确配置「临时下载位置」，否则会导致下载路径异常；修改后建议用单个测试订阅验证最终落盘路径。
      </div>
    </div>
  </div>
</template>

<style scoped>
.qb-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
  margin: 1rem 0 1.5rem;
}

.qb-card {
  padding: var(--ani-doc-card-padding, 20px 22px);
  border-radius: var(--ani-doc-card-radius, 14px);
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.qb-card-head {
  margin-bottom: 0.85rem;
}

.qb-head-copy h3 {
  margin: 0 0 0.25rem;
  font-size: 1rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.qb-head-copy p {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.qb-kv-list {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  overflow: hidden;
}

.qb-kv-row {
  display: grid;
  grid-template-columns: 112px minmax(0, 1fr);
  gap: 0.7rem;
  padding: 0.58rem 0.85rem;
  font-size: 0.83rem;
  line-height: 1.55;
  border-bottom: 1px solid var(--ani-border);
}

.qb-kv-row:last-child {
  border-bottom: none;
}

.qb-kv-k {
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.qb-kv-v {
  color: var(--vp-c-text-2);
}

.qb-layout-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.7rem;
}

.qb-layout-item {
  padding: 0.75rem 0.88rem;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  display: flex;
  flex-direction: column;
  gap: 0.22rem;
}

.qb-layout-item strong {
  font-size: 0.86rem;
  color: var(--vp-c-text-1);
}

.qb-layout-item span {
  font-size: 0.8rem;
  line-height: 1.48;
  color: var(--vp-c-text-2);
}

.qb-warn {
  padding: 0.7rem 0.9rem;
  border-radius: 10px;
  border: 1px solid rgba(245, 158, 11, 0.35);
  background: rgba(245, 158, 11, 0.08);
  font-size: 0.82rem;
  line-height: 1.55;
  color: var(--vp-c-text-1);
}

.qb-wrap code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.82em;
  padding: 0.1rem 0.34rem;
  border-radius: 5px;
  background: var(--ani-inline-code-bg);
  color: var(--vp-c-text-1);
}

@media (max-width: 720px) {
  .qb-layout-grid {
    grid-template-columns: 1fr;
  }

  .qb-kv-row {
    grid-template-columns: 1fr;
    gap: 0.2rem;
  }
}
</style>

<style>
.qb-wrap {
  --ani-border: rgba(15, 23, 42, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.68);
  --ani-surface-muted: rgba(15, 23, 42, 0.032);
  --ani-inline-code-bg: rgba(15, 23, 42, 0.065);
}

html.dark .qb-wrap {
  --ani-border: rgba(255, 255, 255, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.055);
  --ani-surface-muted: rgba(10, 12, 18, 0.36);
  --ani-inline-code-bg: rgba(255, 255, 255, 0.08);
}
</style>
