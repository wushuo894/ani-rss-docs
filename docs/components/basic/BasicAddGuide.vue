<template>
  <div class="ba-wrap vp-raw">
    <!-- 新增订阅默认策略 -->
    <div class="ba-card">
      <div class="ba-card-head">
        <h3>新增订阅默认策略</h3>
        <p>以下选项决定添加新订阅时的初始默认值，修改不会回溯改动已有订阅。</p>
      </div>

      <div class="ba-kv-list">
        <div id="download-new" class="ba-kv-row">
          <span class="ba-kv-k">只下载最新集</span>
          <span class="ba-kv-v">默认仅拉取最新集；存在发布时间时，同日发布的多集也会一起下载（防漏更），无法比较时间时仅留最新条目。不代表「只下未观看」。</span>
        </div>
        <div class="ba-kv-row">
          <span class="ba-kv-k">全局排除策略</span>
          <span class="ba-kv-v"><strong>开启全局排除</strong>（动态引用全局规则）与 <strong>导入全局排除</strong>（复制一份到订阅后独立修改）二者互斥，按需选一。</span>
        </div>
        <div class="ba-kv-row">
          <span class="ba-kv-k">封面质量</span>
          <span class="ba-kv-v">可选 <code>large</code> / <code>medium</code> / <code>common</code>，权衡清晰度与加载速度。</span>
        </div>
        <div class="ba-kv-row">
          <span class="ba-kv-k">默认集数规则</span>
          <span class="ba-kv-v">为新订阅预设自定义集数开关、正则与捕获组索引，写法见 <a href="/custom-episode">自定义集数匹配规则</a>。</span>
        </div>
        <div class="ba-kv-row">
          <span class="ba-kv-k">自动上传</span>
          <span class="ba-kv-v">设置新订阅的「自动上传」默认开关；实际生效需配置 <a href="/config/notification#openlist-upload">OpenList 上传通知</a>。</span>
        </div>
      </div>
    </div>

    <!-- 自动剧集偏移（含交互式模拟器） -->
    <div id="自动剧集偏移" class="ba-card">
      <div class="ba-card-head">
        <h3>自动剧集偏移</h3>
        <p>默认关闭；开启后在添加订阅时按 RSS 最小集数自动计算偏移（主源与备用源独立计算，剧场版不参与）。</p>
      </div>

      <div id="自动偏移类型" class="ba-tab-bar">
        <button
          type="button"
          class="ba-tab"
          :class="{ 'is-active': offsetMode === 'auto' }"
          @click="offsetMode = 'auto'"
        >
          Auto 模式（默认 · 从第 1 集编起）
        </button>
        <button
          type="button"
          class="ba-tab"
          :class="{ 'is-active': offsetMode === 'bangumi' }"
          @click="offsetMode = 'bangumi'"
        >
          Bangumi 模式（跟随正篇连续编号）
        </button>
      </div>

      <!-- 模式说明（单根 div + v-show，避免 SSR Hydration Fragment 异常） -->
      <div v-show="offsetMode === 'auto'" class="ba-mode-box">
        <p>将 RSS 中的最小整数集数对齐到第 <strong>1</strong> 集，适合每季独立编号：</p>
        <div class="ba-ex-grid">
          <div class="ba-ex-item"><strong>无职转生 S2</strong><span>RSS 从 <code>0</code> 开始 → 偏移 <code>+1</code> → 第 <code>1</code> 集</span></div>
          <div class="ba-ex-item"><strong>我推的孩子 S2</strong><span>RSS 从 <code>12</code> 开始 → 偏移 <code>-11</code> → 第 <code>1</code> 集</span></div>
        </div>
      </div>

      <div v-show="offsetMode === 'bangumi'" class="ba-mode-box">
        <p>根据 <code>BgmUrl</code> 读取 Bangumi 最小正篇集数作为起点；当最小正篇 &gt; <code>1</code> 时，订阅的 <strong>季</strong> 自动设为 <code>1</code>（正篇为空则回退从 <code>1</code> 开始）。</p>
        <div class="ba-ex-grid">
          <div class="ba-ex-item"><strong>RSS 最小 1 / BGM 起点 13</strong><span>偏移 <code>+12</code> → 第 <code>13</code> 集</span></div>
          <div class="ba-ex-item"><strong>RSS 最小 25 / BGM 起点 13</strong><span>偏移 <code>-12</code> → 第 <code>13</code> 集</span></div>
        </div>
      </div>

      <!-- 在线试算器 -->
      <div class="ba-calc">
        <div class="ba-calc-inputs">
          <label class="ba-field">
            <span>RSS 最小集数（支持 .5）</span>
            <input v-model.number="rssMin" type="number" step="0.5" min="0" />
          </label>
          <label v-show="offsetMode === 'bangumi'" class="ba-field">
            <span>Bangumi 最小正篇集数</span>
            <input v-model.number="bgmStart" type="number" step="1" min="1" />
          </label>
        </div>

        <div class="ba-calc-res">
          <div class="ba-res-chip">
            <span>自动偏移</span>
            <strong>{{ calcResult.offsetLabel }}</strong>
          </div>
          <div class="ba-res-chip">
            <span>调整后起始集</span>
            <strong>{{ calcResult.adjusted }}</strong>
          </div>
          <div v-show="offsetMode === 'bangumi'" class="ba-res-chip">
            <span>季数处理</span>
            <strong>{{ calcResult.seasonHint }}</strong>
          </div>
        </div>
      </div>

      <div class="ba-warn">
        <strong>注意：</strong>RSS 无可用条目时偏移为 <code>0</code>；若最小集数为 <code>.5</code> 集，会对齐到目标起始集的前半集（如目标 <code>13</code> 时 <code>0.5</code> 偏移 <code>+12</code> → <code>12.5</code>）。若源站已移除早期剧集，请在添加时手工核对。
      </div>
    </div>

    <!-- 标题与元数据来源 -->
    <div class="ba-card">
      <div class="ba-card-head">
        <h3>标题格式与元数据来源</h3>
        <p>控制订阅标题是否附带年份、TMDB ID 以及使用哪种语言的标准名称。</p>
      </div>

      <div class="ba-kv-list">
        <div class="ba-kv-row">
          <span class="ba-kv-k">标题添加年份</span>
          <span class="ba-kv-v">如 <code>Re：从零开始的异世界生活 (2016)</code>；默认取 Bangumi 年份，开启 TMDB 标题时取 TMDB 年份。</span>
        </div>
        <div class="ba-kv-row">
          <span class="ba-kv-k">TMDB ID</span>
          <span class="ba-kv-v">默认格式 <code>女仆冥土小姐。 [tmdbid=242143]</code>；启用 <strong>Plex Mode</strong> 后改为 <code>{tmdb-242143}</code>。</span>
        </div>
        <div class="ba-kv-row">
          <span class="ba-kv-k">TMDB 标题与语言</span>
          <span class="ba-kv-v">拉取 TMDB 标准标题并按地区返回本地化名称；附带「仅获取动漫」「使用原标题」「优先获取罗马音」三个细项开关。</span>
        </div>
        <div class="ba-kv-row">
          <span class="ba-kv-k">Bangumi 日语标题</span>
          <span class="ba-kv-v">自动抓取 <a href="https://bgm.tv/" target="_blank" rel="noopener noreferrer">Bangumi</a> 原版日语标题，减少译名差异。</span>
        </div>
        <div class="ba-kv-row">
          <span class="ba-kv-k">自动刮削</span>
          <span class="ba-kv-v">已独立归类到 <a href="/config/basic/scrape">刮削设置</a>（含追更天数、<code>tvshow.nfo</code> 与 TMDB 接口配置）。</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {computed, ref} from 'vue'

const offsetMode = ref('auto')
const rssMin = ref(12)
const bgmStart = ref(13)

// 根据 Auto / Bangumi 规则实时计算自动剧集偏移（含 .5 集对齐逻辑）
const calcResult = computed(() => {
  const minVal = Number.isFinite(rssMin.value) ? rssMin.value : 1
  const targetStart = offsetMode.value === 'bangumi'
    ? Math.max(1, Math.floor(Number.isFinite(bgmStart.value) ? bgmStart.value : 1))
    : 1

  const isHalf = Math.abs((minVal % 1) - 0.5) < 0.001
  const target = isHalf ? targetStart - 0.5 : targetStart
  const offset = Math.round(target - minVal)
  const adjusted = Number((minVal + offset).toFixed(1))

  return {
    offsetLabel: offset > 0 ? `+${offset}` : `${offset}`,
    adjusted: `第 ${adjusted} 集`,
    seasonHint: targetStart > 1 ? '季自动设为 1' : '保持原季数',
  }
})
</script>

<style scoped>
.ba-wrap {
  --ba-surface: rgba(255, 255, 255, 0.68);
  --ba-surface-sub: rgba(15, 23, 42, 0.032);
  --ba-border: rgba(15, 23, 42, 0.09);
  --ba-text: #1c1c1e;
  --ba-text-muted: #52525b;
  --ba-accent: #e05a2b;
  --ba-accent-soft: rgba(224, 90, 43, 0.1);
  --ba-accent-border: rgba(224, 90, 43, 0.32);

  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 16px 0 24px;
  color: var(--ba-text);
  font-size: 14px;
  line-height: 1.65;
}

.ba-card {
  padding: 20px 22px;
  border-radius: 16px;
  background: var(--ba-surface);
  border: 1px solid var(--ba-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
  scroll-margin-top: 84px;
}

.ba-card-head {
  margin-bottom: 14px;
}

.ba-card-head h3 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: var(--ba-text);
}

.ba-card-head p {
  margin: 0;
  font-size: 13.5px;
  color: var(--ba-text-muted);
}

.ba-kv-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ba-kv-row {
  display: grid;
  grid-template-columns: 148px minmax(0, 1fr);
  gap: 12px;
  align-items: baseline;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--ba-surface-sub);
  border: 1px solid var(--ba-border);
  scroll-margin-top: 84px;
}

.ba-kv-k {
  font-size: 13px;
  font-weight: 700;
  color: var(--ba-text);
}

.ba-kv-v {
  font-size: 13px;
  color: var(--ba-text-muted);
}

.ba-kv-v a {
  color: var(--ba-accent);
  font-weight: 600;
  text-decoration: none;
}

.ba-kv-v a:hover {
  text-decoration: underline;
}

.ba-kv-v code,
.ba-mode-box code,
.ba-warn code {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--ba-accent-soft);
  color: var(--ba-accent);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
}

.ba-tab-bar {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 12px;
  scroll-margin-top: 84px;
}

.ba-tab {
  padding: 7px 14px;
  border-radius: 10px;
  border: 1px solid var(--ba-border);
  background: var(--ba-surface-sub);
  color: var(--ba-text-muted);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.16s ease;
}

.ba-tab.is-active {
  background: var(--ba-accent-soft);
  border-color: var(--ba-accent-border);
  color: var(--ba-accent);
}

.ba-mode-box {
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--ba-surface-sub);
  border: 1px solid var(--ba-border);
  margin-bottom: 12px;
}

.ba-mode-box p {
  margin: 0 0 10px;
  font-size: 13px;
  color: var(--ba-text-muted);
}

.ba-ex-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.ba-ex-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 11px;
  border-radius: 8px;
  background: var(--ba-surface);
  border: 1px solid var(--ba-border);
  font-size: 12.5px;
  color: var(--ba-text-muted);
}

.ba-ex-item strong {
  color: var(--ba-text);
  font-size: 12.5px;
}

.ba-calc {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--ba-surface-sub);
  border: 1px solid var(--ba-accent-border);
}

.ba-calc-inputs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.ba-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ba-text-muted);
}

.ba-field input {
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid var(--ba-border);
  background: var(--ba-surface);
  color: var(--ba-text);
  font-size: 13.5px;
  font-family: var(--vp-font-family-mono);
}

.ba-field input:focus {
  outline: none;
  border-color: var(--ba-accent);
}

.ba-calc-res {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.ba-res-chip {
  flex: 1;
  min-width: 130px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-radius: 9px;
  background: var(--ba-surface);
  border: 1px solid var(--ba-border);
  font-size: 12.5px;
  color: var(--ba-text-muted);
}

.ba-res-chip strong {
  color: var(--ba-accent);
  font-size: 14px;
  font-family: var(--vp-font-family-mono);
}

.ba-warn {
  margin-top: 12px;
  padding: 10px 13px;
  border-radius: 10px;
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.28);
  font-size: 13px;
  color: var(--ba-text-muted);
}

.ba-warn strong {
  color: var(--ba-text);
}

@media (max-width: 720px) {
  .ba-kv-row,
  .ba-ex-grid,
  .ba-calc-inputs {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
html.dark .ba-wrap {
  --ba-surface: rgba(255, 255, 255, 0.055);
  --ba-surface-sub: rgba(10, 12, 18, 0.36);
  --ba-border: rgba(255, 255, 255, 0.09);
  --ba-text: #f4f4f6;
  --ba-text-muted: #a8a8b3;
  --ba-accent: #ff7a45;
  --ba-accent-soft: rgba(255, 122, 69, 0.16);
  --ba-accent-border: rgba(255, 122, 69, 0.36);
}
</style>
