<template>
  <div class="bbk-wrap vp-raw">
    <!-- 自动备份 -->
    <div class="bbk-card">
      <div class="bbk-card-head">
        <h3>自动备份配置</h3>
        <p>入口：<strong>设置 → 基本设置 → 备份</strong>，按运行环境时区每天 <code>00:00</code> 自动归档。</p>
      </div>

      <div class="bbk-kv-list">
        <div class="bbk-kv-row">
          <span class="bbk-kv-k">备份路径与去重</span>
          <span class="bbk-kv-v">保存于配置目录 <code>backup/YYYY-MM-DD.zip</code>，同一天已有备份时不重复生成。</span>
        </div>
        <div class="bbk-kv-row">
          <span class="bbk-kv-k">保留天数</span>
          <span class="bbk-kv-v">输入框的「天」指<strong>备份保留天数</strong>（非执行间隔）；每次自动备份时自动清理过期文件，关闭开关后停止备份。</span>
        </div>
      </div>
    </div>

    <!-- 导出与导入对比 -->
    <div class="bbk-card">
      <div class="bbk-card-head">
        <h3>手动导出与导入恢复</h3>
        <p>完整备份适合迁移或灾备恢复；若仅需合并订阅，请使用订阅列表的 JSON 导入。</p>
      </div>

      <div class="bbk-grid">
        <div class="bbk-box">
          <div class="bbk-box-title">导出设置（ZIP）</div>
          <ul>
            <li><strong>包含：</strong>全局设置、订阅数据、相关 <code>files</code> 数据、<code>torrents</code> 种子记录。</li>
            <li><strong>不包含：</strong>已下载的视频文件。迁移媒体库需另行拷贝视频目录并更新新环境的下载器地址与路径。</li>
          </ul>
        </div>

        <div class="bbk-box is-warn">
          <div class="bbk-box-title">导入设置（全量覆盖）</div>
          <ol>
            <li>如需保留现状，先执行一次「导出设置」。</li>
            <li>点击「导入设置」，确认覆盖提示并选择 ZIP 文件。</li>
            <li>导入后自动重载配置、重启后台任务并刷新页面。</li>
          </ol>
        </div>
      </div>

      <div class="bbk-warn">
        <strong>覆盖提醒：</strong>导入会<strong>全量覆盖</strong>现有设置、订阅、种子记录以及账号密码与 API Key（并非合并）。若仅想合并订阅，请在订阅列表使用 <strong>JSON 导入</strong> 并选择「替换现有数据」或「跳过冲突数据」。
      </div>
    </div>
  </div>
</template>

<style scoped>
.bbk-wrap {
  --bbk-surface: rgba(255, 255, 255, 0.68);
  --bbk-surface-sub: rgba(15, 23, 42, 0.032);
  --bbk-border: rgba(15, 23, 42, 0.09);
  --bbk-text: #1c1c1e;
  --bbk-text-muted: #52525b;
  --bbk-accent: #e05a2b;
  --bbk-accent-soft: rgba(224, 90, 43, 0.1);
  --bbk-accent-border: rgba(224, 90, 43, 0.32);

  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 16px 0 24px;
  color: var(--bbk-text);
  font-size: 14px;
  line-height: 1.65;
}

.bbk-card {
  padding: 20px 22px;
  border-radius: 16px;
  background: var(--bbk-surface);
  border: 1px solid var(--bbk-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.bbk-card-head {
  margin-bottom: 14px;
}

.bbk-card-head h3 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: var(--bbk-text);
}

.bbk-card-head p {
  margin: 0;
  font-size: 13.5px;
  color: var(--bbk-text-muted);
}

.bbk-card-head code,
.bbk-kv-v code,
.bbk-box code {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--bbk-accent-soft);
  color: var(--bbk-accent);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
}

.bbk-kv-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.bbk-kv-row {
  display: grid;
  grid-template-columns: 148px minmax(0, 1fr);
  gap: 12px;
  align-items: baseline;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--bbk-surface-sub);
  border: 1px solid var(--bbk-border);
}

.bbk-kv-k {
  font-size: 13px;
  font-weight: 700;
  color: var(--bbk-text);
}

.bbk-kv-v {
  font-size: 13px;
  color: var(--bbk-text-muted);
}

.bbk-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.bbk-box {
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--bbk-surface-sub);
  border: 1px solid var(--bbk-border);
}

.bbk-box.is-warn {
  border-color: rgba(245, 158, 11, 0.36);
}

.bbk-box-title {
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 700;
  color: var(--bbk-text);
}

.bbk-box ul,
.bbk-box ol {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  color: var(--bbk-text-muted);
}

.bbk-warn {
  margin-top: 12px;
  padding: 10px 13px;
  border-radius: 10px;
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.28);
  font-size: 13px;
  color: var(--bbk-text-muted);
}

.bbk-warn strong {
  color: var(--bbk-text);
}

@media (max-width: 720px) {
  .bbk-kv-row,
  .bbk-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
html.dark .bbk-wrap {
  --bbk-surface: rgba(255, 255, 255, 0.055);
  --bbk-surface-sub: rgba(10, 12, 18, 0.36);
  --bbk-border: rgba(255, 255, 255, 0.09);
  --bbk-text: #f4f4f6;
  --bbk-text-muted: #a8a8b3;
  --bbk-accent: #ff7a45;
  --bbk-accent-soft: rgba(255, 122, 69, 0.16);
  --bbk-accent-border: rgba(255, 122, 69, 0.36);
}
</style>
