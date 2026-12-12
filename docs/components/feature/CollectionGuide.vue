<template>
  <div class="cl-wrap vp-raw">
    <!-- 使用条件条 -->
    <div class="cl-req-bar">
      <span class="cl-req-pill"><v-icon icon="mdi-check-circle-outline" size="15" /> 仅支持 qBittorrent</span>
      <span class="cl-req-pill"><v-icon icon="mdi-file-outline" size="15" /> 上传 .torrent（不支持磁力链）</span>
      <span class="cl-req-pill"><v-icon icon="mdi-folder-sync-outline" size="15" /> 容器路径映射须一致</span>
    </div>

    <!-- 5 步流程 -->
    <div class="cl-card">
      <div class="cl-head">
        <h3>整季合集操作流程</h3>
        <p>合集按本次提交的种子一次性执行下载，不会创建持续轮询的 RSS 订阅。</p>
      </div>
      <div class="cl-steps">
        <div v-for="(s, idx) in steps" :key="s.title" class="cl-step">
          <span class="cl-step-num">{{ idx + 1 }}</span>
          <div class="cl-step-copy">
            <strong>{{ s.title }}</strong>
            <span>{{ s.desc }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 关键说明 -->
    <div class="cl-warn">
      <strong>预览即最终下载清单：</strong>未出现在最终预览中的文件会被设为「不下载」。开始前请确认视频与字幕均已正确识别；若集数异常可先调整 <a href="/custom-episode">自定义集数规则</a> 或集数偏移后重新预览。合集任务沿用 <a href="/config/download/qbittorrent">qBittorrent 设置</a> 中的限速、做种与内容布局。
    </div>
  </div>
</template>

<script setup>
const steps = [
  {title: '搜索并关联作品', desc: '打开「添加合集」，搜索选择 Bangumi 作品并核对标题与 TMDB 信息。'},
  {title: '配置路径与规则', desc: '填写字幕组、季、集数偏移与保存位置，按需微调匹配/排除与重命名模板。'},
  {title: '上传 .torrent 种子', desc: '点击「选择并上传种子」，载入整季合集种子文件。'},
  {title: '预览核对文件', desc: '点击「预览」，检查识别出的集数、保留文件与重命名目标路径。'},
  {title: '提交开始下载', desc: '点击「开始」，程序向 qBittorrent 添加任务并完成选集、重命名后启动。'},
]
</script>

<style scoped>
.cl-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
  margin: 1rem 0 1.5rem;
}

.cl-req-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.cl-req-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.cl-card {
  padding: var(--ani-doc-card-padding, 20px 22px);
  border-radius: var(--ani-doc-card-radius, 14px);
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.cl-head h3 {
  margin: 0 0 0.25rem;
  font-size: 1rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.cl-head p {
  margin: 0 0 0.9rem;
  font-size: 0.84rem;
  color: var(--vp-c-text-2);
}

.cl-steps {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  overflow: hidden;
}

.cl-step {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.68rem 0.85rem;
  border-bottom: 1px solid var(--ani-border);
}

.cl-step:last-child {
  border-bottom: none;
}

.cl-step-num {
  width: 22px;
  height: 22px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
  color: #fff;
  background: var(--vp-c-brand-1);
  flex-shrink: 0;
  margin-top: 1px;
}

.cl-step-copy {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.cl-step-copy strong {
  font-size: 0.86rem;
  color: var(--vp-c-text-1);
}

.cl-step-copy span {
  font-size: 0.82rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.cl-warn {
  padding: 0.75rem 0.95rem;
  border-radius: 12px;
  border: 1px solid rgba(245, 158, 11, 0.35);
  background: rgba(245, 158, 11, 0.08);
  font-size: 0.83rem;
  line-height: 1.55;
  color: var(--vp-c-text-1);
}

.cl-warn a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 600;
}

.cl-warn a:hover {
  text-decoration: underline;
}
</style>

<style>
.cl-wrap {
  --ani-border: rgba(15, 23, 42, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.68);
  --ani-surface-muted: rgba(15, 23, 42, 0.032);
}

html.dark .cl-wrap {
  --ani-border: rgba(255, 255, 255, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.055);
  --ani-surface-muted: rgba(10, 12, 18, 0.36);
}
</style>
