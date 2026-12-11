<template>
  <div class="bs-wrap vp-raw">
    <!-- 自动刮削与追更天数 -->
    <div class="bs-card">
      <div class="bs-card-head">
        <h3>自动刮削与追更刷新</h3>
        <p>入口：<strong>设置 → 基本设置 → 刮削设置</strong>，自动向本地媒体目录写入 TMDB 元数据与图片。</p>
      </div>

      <div class="bs-kv-list">
        <div class="bs-kv-row">
          <span class="bs-kv-k">自动刮削</span>
          <span class="bs-kv-v">下载完成时自动触发（需具备正确 TMDB 信息且本地目录可被 ANI-RSS 访问）。<strong>Aria2 不支持</strong>此触发链路。</span>
        </div>
        <div class="bs-kv-row">
          <span class="bs-kv-k">手动刮削 / 强制 [F]</span>
          <span class="bs-kv-v">可在订阅封面菜单手动触发：<strong>刮削</strong>仅补全缺失文件；<strong>刮削 [F]</strong> 强制覆盖刷新已有元数据与图片。</span>
        </div>
        <div class="bs-kv-row">
          <span class="bs-kv-k">追更天数</span>
          <span class="bs-kv-v">每次刮削时，TMDB 播出日期在设定天数内的剧集会刷新已有集 NFO 与缩略图（补全后期完善的简介/标题）；它不是独立定时任务。</span>
        </div>
      </div>
    </div>

    <!-- 本地目录结构 -->
    <div id="tvshow-nfo" class="bs-card">
      <div class="bs-card-head">
        <h3>tvshow.nfo 与本地文件结构</h3>
        <p>默认按「作品目录 / Season 季」写入，<code>tvshow.nfo</code> 位于当前下载目录的上一级。</p>
      </div>

      <div class="bs-tree-grid">
        <div class="bs-tree-card">
          <div class="bs-tree-title">TV 剧集（默认结构）</div>
          <pre class="bs-tree-code"><code>作品目录/
├── tvshow.nfo          # 作品元数据（位于季目录上一级）
├── poster.* / fanart.* # 作品图片
├── season01-poster.*   # 季封面
└── Season 1/
    ├── season.nfo
    ├── 标题 S01E01.nfo
    └── 标题 S01E01-thumb.*</code></pre>
        </div>
        <div class="bs-tree-card">
          <div class="bs-tree-title">剧场版 &amp; 特殊说明</div>
          <ul class="bs-bullet">
            <li><strong>剧场版</strong>：使用电影元数据，生成视频对应的 NFO 与图片。</li>
            <li><strong>TMDB 剧集组</strong>：设置后按剧集组获取季/集元数据，请同步核对订阅季与集数。</li>
            <li><strong>未匹配与 .5 集</strong>：无法匹配 TMDB 剧集的文件及 <code>.5</code> 集不会生成集元数据。</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- bangumi.ini 与 TMDB 接口 -->
    <div class="bs-card">
      <div class="bs-card-head">
        <h3>bangumi.ini 与 TMDB 接口配置</h3>
        <p>标题选择与语言设置位于 <a href="/config/basic/add">添加订阅配置</a>。</p>
      </div>

      <div class="bs-ini-box">
        <div class="bs-ini-head">
          <span><strong>bangumi.ini</strong>（开启后写入下载目录，记录 Bgm ID 与偏移；普通刮削保留，强制刮削重写）</span>
          <button
            type="button"
            class="bs-copy-btn"
            @click="copyText(iniSample, 'ini')"
          >
            {{ copiedKey === 'ini' ? '已复制' : '复制示例' }}
          </button>
        </div>
        <pre class="bs-ini-code"><code>{{ iniSample }}</code></pre>
      </div>

      <div class="bs-api-grid">
        <div v-for="item in apiItems" :key="item.key" class="bs-api-item">
          <div class="bs-api-top">
            <code>{{ item.key }}</code>
            <button
              v-if="item.defaultVal"
              type="button"
              class="bs-copy-btn"
              @click="copyText(item.defaultVal, item.key)"
            >
              {{ copiedKey === item.key ? '已复制' : '复制默认' }}
            </button>
          </div>
          <p>{{ item.desc }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'

const iniSample = `[Bangumi]
id=544109
offset=0`

const apiItems = [
  {key: 'TmdbApi', desc: 'TMDB API 地址，默认 https://api.themoviedb.org', defaultVal: 'https://api.themoviedb.org'},
  {key: 'TmdbApiKey', desc: '自备 TMDB API 密钥，留空使用系统默认', defaultVal: ''},
  {key: 'TmdbImage', desc: 'TMDB 图片服务地址，默认 https://image.tmdb.org', defaultVal: 'https://image.tmdb.org'},
]

const copiedKey = ref('')
let timer = null

async function copyText(text, key) {
  try {
    await navigator.clipboard.writeText(text)
    copiedKey.value = key
    clearTimeout(timer)
    timer = setTimeout(() => {
      copiedKey.value = ''
    }, 1500)
  } catch {
    // 忽略不支持剪贴板的环境
  }
}
</script>

<style scoped>
.bs-wrap {
  --bs-surface: rgba(255, 255, 255, 0.68);
  --bs-surface-sub: rgba(15, 23, 42, 0.032);
  --bs-border: rgba(15, 23, 42, 0.09);
  --bs-text: #1c1c1e;
  --bs-text-muted: #52525b;
  --bs-accent: #e05a2b;
  --bs-accent-soft: rgba(224, 90, 43, 0.1);
  --bs-accent-border: rgba(224, 90, 43, 0.32);

  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 16px 0 24px;
  color: var(--bs-text);
  font-size: 14px;
  line-height: 1.65;
}

.bs-card {
  padding: 20px 22px;
  border-radius: 16px;
  background: var(--bs-surface);
  border: 1px solid var(--bs-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
  scroll-margin-top: 84px;
}

.bs-card-head {
  margin-bottom: 14px;
}

.bs-card-head h3 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: var(--bs-text);
}

.bs-card-head p {
  margin: 0;
  font-size: 13.5px;
  color: var(--bs-text-muted);
}

.bs-card-head a {
  color: var(--bs-accent);
  font-weight: 600;
  text-decoration: none;
}

.bs-card-head a:hover {
  text-decoration: underline;
}

.bs-kv-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.bs-kv-row {
  display: grid;
  grid-template-columns: 148px minmax(0, 1fr);
  gap: 12px;
  align-items: baseline;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--bs-surface-sub);
  border: 1px solid var(--bs-border);
}

.bs-kv-k {
  font-size: 13px;
  font-weight: 700;
  color: var(--bs-text);
}

.bs-kv-v {
  font-size: 13px;
  color: var(--bs-text-muted);
}

.bs-tree-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.bs-tree-card {
  padding: 13px 15px;
  border-radius: 12px;
  background: var(--bs-surface-sub);
  border: 1px solid var(--bs-border);
}

.bs-tree-title {
  margin-bottom: 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--bs-text);
}

.bs-tree-code,
.bs-ini-code {
  margin: 0;
  padding: 10px 12px;
  border-radius: 9px;
  background: var(--bs-surface);
  border: 1px solid var(--bs-border);
  overflow-x: auto;
  font-size: 12px;
  line-height: 1.65;
  font-family: var(--vp-font-family-mono);
  color: var(--bs-text-muted);
}

.bs-bullet {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  color: var(--bs-text-muted);
}

.bs-bullet code,
.bs-card-head code {
  padding: 1px 5px;
  border-radius: 5px;
  background: var(--bs-accent-soft);
  color: var(--bs-accent);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
}

.bs-ini-box {
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--bs-surface-sub);
  border: 1px solid var(--bs-border);
  margin-bottom: 12px;
}

.bs-ini-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 8px;
  font-size: 12.5px;
  color: var(--bs-text-muted);
}

.bs-copy-btn {
  padding: 3px 10px;
  border-radius: 7px;
  border: 1px solid var(--bs-accent-border);
  background: var(--bs-accent-soft);
  color: var(--bs-accent);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}

.bs-api-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.bs-api-item {
  padding: 12px 14px;
  border-radius: 11px;
  background: var(--bs-surface-sub);
  border: 1px solid var(--bs-border);
}

.bs-api-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin-bottom: 6px;
}

.bs-api-top code {
  color: var(--bs-accent);
  font-size: 12.5px;
  font-weight: 700;
  font-family: var(--vp-font-family-mono);
}

.bs-api-item p {
  margin: 0;
  font-size: 12.5px;
  color: var(--bs-text-muted);
}

@media (max-width: 760px) {
  .bs-kv-row,
  .bs-tree-grid,
  .bs-api-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
html.dark .bs-wrap {
  --bs-surface: rgba(255, 255, 255, 0.055);
  --bs-surface-sub: rgba(10, 12, 18, 0.36);
  --bs-border: rgba(255, 255, 255, 0.09);
  --bs-text: #f4f4f6;
  --bs-text-muted: #a8a8b3;
  --bs-accent: #ff7a45;
  --bs-accent-soft: rgba(255, 122, 69, 0.16);
  --bs-accent-border: rgba(255, 122, 69, 0.36);
}
</style>
