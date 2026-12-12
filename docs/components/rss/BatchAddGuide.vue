<template>
  <div class="ba-wrap vp-raw">
    <!-- 4 步流程 -->
    <div class="ba-steps-grid">
      <div v-for="(step, idx) in steps" :key="step.title" class="ba-step-card">
        <div class="ba-step-num">{{ idx + 1 }}</div>
        <h4>{{ step.title }}</h4>
        <p>{{ step.desc }}</p>
      </div>
    </div>

    <!-- 规则与行为双卡 -->
    <div class="ba-grid">
      <div class="ba-card">
        <div class="ba-card-head">
          <v-icon icon="mdi-source-branch" size="19" class="ba-icon" />
          <h3>主/备用源、匹配与偏移</h3>
        </div>
        <div class="ba-kv-list">
          <div class="ba-kv-row">
            <span class="ba-kv-k">源优先级</span>
            <span class="ba-kv-v">同一作品的第 1 个字幕组作主 RSS，其余作备用 RSS（<a href="/config/basic/rss#back-rss">备用 RSS</a> 默认已启用）。</span>
          </div>
          <div class="ba-kv-row">
            <span class="ba-kv-k">匹配隔离</span>
            <span class="ba-kv-v">附带规则自动写成 <code>&#123;&#123;字幕组名&#125;&#125;:规则</code>，避免影响同一作品的其他字幕组。</span>
          </div>
          <div class="ba-kv-row">
            <span class="ba-kv-k">分别偏移</span>
            <span class="ba-kv-v">开启 <a href="/config/basic/add#自动剧集偏移">自动剧集偏移</a> 后会为主源与各备用源独立计算，确认前可手工微调。</span>
          </div>
        </div>
      </div>

      <div class="ba-card">
        <div class="ba-card-head">
          <v-icon icon="mdi-shield-check-outline" size="19" class="ba-icon" />
          <h3>失败、取消与重复处理</h3>
        </div>
        <div class="ba-kv-list">
          <div class="ba-kv-row">
            <span class="ba-kv-k">失败重试</span>
            <span class="ba-kv-v">作品依次解析，单页失败不阻塞后续加载，可在失败标签页直接点击「重试」。</span>
          </div>
          <div class="ba-kv-row">
            <span class="ba-kv-k">关闭标签</span>
            <span class="ba-kv-v">关闭不需要的标签页仅移除待添加项，已成功添加的订阅不会被删除。</span>
          </div>
          <div class="ba-kv-row">
            <span class="ba-kv-k">重复与防误触</span>
            <span class="ba-kv-v">默认不覆盖重复订阅（见 <a href="/add-rss#duplicate-subscriptions">重复订阅处理</a>）；窗口不会因点遮罩或按 <code>Esc</code> 误关。</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const steps = [
  {title: '挑选作品与字幕组', desc: '在 Mikan / AniBT / AnimeGarden 选番页勾选多个作品或字幕组及匹配规则。'},
  {title: '自动分组解析', desc: '打开「批量添加订阅」，程序按作品分组并依次解析订阅草稿。'},
  {title: '逐标签核对参数', desc: '每部作品独立占一个可关闭标签页，核对标题、季、主/备 RSS 与偏移。'},
  {title: '确认完成添加', desc: '逐一确认各标签页中的订阅，全部处理完毕后弹窗自动关闭。'},
]
</script>

<style scoped>
.ba-wrap {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 1rem 0 1.5rem;
}

.ba-steps-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.75rem;
}

.ba-step-card,
.ba-card {
  padding: var(--ani-doc-card-padding, 20px 22px);
  border-radius: var(--ani-doc-card-radius, 14px);
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(12px) saturate(140%);
  -webkit-backdrop-filter: blur(12px) saturate(140%);
}

.ba-step-num {
  width: 24px;
  height: 24px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.5rem;
  font-size: 0.78rem;
  font-weight: 700;
  color: #fff;
  background: var(--vp-c-brand-1);
}

.ba-step-card h4 {
  margin: 0 0 0.3rem;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.ba-step-card p {
  margin: 0;
  font-size: 0.8rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.ba-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem;
}

.ba-card-head {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.75rem;
}

.ba-card-head h3 {
  margin: 0;
  font-size: 0.96rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.ba-icon {
  color: var(--vp-c-brand-1);
}

.ba-kv-list {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  overflow: hidden;
}

.ba-kv-row {
  display: grid;
  grid-template-columns: 82px minmax(0, 1fr);
  gap: 0.65rem;
  padding: 0.58rem 0.78rem;
  font-size: 0.82rem;
  line-height: 1.5;
  border-bottom: 1px solid var(--ani-border);
}

.ba-kv-row:last-child {
  border-bottom: none;
}

.ba-kv-k {
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.ba-kv-v {
  color: var(--vp-c-text-2);
}

.ba-kv-v a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 500;
}

.ba-kv-v a:hover {
  text-decoration: underline;
}

.ba-wrap code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.82em;
  padding: 0.1rem 0.34rem;
  border-radius: 5px;
  background: var(--ani-inline-code-bg);
  color: var(--vp-c-text-1);
}

@media (max-width: 820px) {
  .ba-steps-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ba-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .ba-steps-grid {
    grid-template-columns: 1fr;
  }

  .ba-kv-row {
    grid-template-columns: 1fr;
    gap: 0.2rem;
  }
}
</style>

<style>
.ba-wrap {
  --ani-border: rgba(15, 23, 42, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.68);
  --ani-surface-muted: rgba(15, 23, 42, 0.032);
  --ani-inline-code-bg: rgba(15, 23, 42, 0.065);
}

html.dark .ba-wrap {
  --ani-border: rgba(255, 255, 255, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.055);
  --ani-surface-muted: rgba(10, 12, 18, 0.36);
  --ani-inline-code-bg: rgba(255, 255, 255, 0.08);
}
</style>
