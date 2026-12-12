<template>
  <div class="ar-wrap vp-raw">
    <!-- 顶部快捷入口 -->
    <div class="ar-quick-grid">
      <a href="/chrome-extension" class="ar-quick-card">
        <v-icon icon="mdi-google-chrome" size="18" class="ar-icon" />
        <div>
          <strong>Chrome 订阅助手</strong>
          <span>在 AniBT / Mikan / AnimeGarden 页面一键添加</span>
        </div>
      </a>
      <a href="/batch-add" class="ar-quick-card">
        <v-icon icon="mdi-playlist-plus" size="18" class="ar-icon" />
        <div>
          <strong>批量添加订阅</strong>
          <span>一次添加多部作品或同作品多字幕组</span>
        </div>
      </a>
      <a href="/collection" class="ar-quick-card">
        <v-icon icon="mdi-archive-arrow-down-outline" size="18" class="ar-icon" />
        <div>
          <strong>合集下载</strong>
          <span>使用整季种子快速补番</span>
        </div>
      </a>
    </div>

    <!-- 分组参数卡片 -->
    <div class="ar-card">
      <div class="ar-card-head">
        <div class="ar-head-copy">
          <h3>订阅配置项说明</h3>
          <p>支持从 Mikan / AniBT / AnimeGarden 选番或手工粘贴 RSS，解析后核对以下选项即可添加。</p>
        </div>
        <div class="ar-tabs" role="tablist" aria-label="订阅配置分组">
          <button
            v-for="tab in tabs"
            :key="tab.key"
            type="button"
            role="tab"
            class="ar-tab"
            :class="{ 'is-active': activeTab === tab.key }"
            :aria-selected="activeTab === tab.key"
            @click="activeTab = tab.key"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <!-- 基础与源 -->
      <div v-show="activeTab === 'basic'" class="ar-pane">
        <div class="ar-kv-list">
          <div class="ar-kv-row">
            <span class="ar-kv-k">标题 / TMDB</span>
            <span class="ar-kv-v">订阅展示名与 TMDB 匹配名称；启用 <strong>剧集组</strong> 后会按剧集组获取季、集元数据与 <a href="/config/basic/scrape#tvshow-nfo">tvshow.nfo</a>。</span>
          </div>
          <div class="ar-kv-row">
            <span class="ar-kv-k">BgmUrl / 总集数</span>
            <span class="ar-kv-v">关联 Bangumi 条目链接与总集数，总集数可用于追完后自动禁用订阅。</span>
          </div>
          <div class="ar-kv-row">
            <span class="ar-kv-k">主 / 备用 RSS</span>
            <span class="ar-kv-v">主订阅源与多路备用源，提升稳定性（<a href="/config/basic/rss#back-rss">备用 RSS</a> 默认已启用，支持自动洗版）。</span>
          </div>
          <div class="ar-kv-row">
            <span class="ar-kv-k">季与集数偏移</span>
            <span class="ar-kv-v">在识别集数上加偏移值（如原始 <code>12</code> + 偏移 <code>-11</code> = 第 <code>1</code> 集）。支持 <a href="/config/basic/add#自动剧集偏移">自动剧集偏移</a>（<code>Auto</code> 从第 1 集编起；<code>Bangumi</code> 跟随正篇编号，最小正篇 &gt; 1 时季自动设为 <code>1</code>）。</span>
          </div>
          <div class="ar-kv-row">
            <span class="ar-kv-k">剧场版</span>
            <span class="ar-kv-v">若剧场版保存位置为空则沿用默认保存位置；因命名结构各异不执行重命名，Emby 可直接按文件夹名刮削。</span>
          </div>
        </div>
      </div>

      <!-- 匹配与筛选 -->
      <div v-show="activeTab === 'filter'" class="ar-pane">
        <div class="ar-kv-list">
          <div class="ar-kv-row">
            <span class="ar-kv-k">匹配（AND）</span>
            <span class="ar-kv-v">支持正则表达式；多条适用规则需 <strong>全部满足</strong> 才保留。</span>
          </div>
          <div class="ar-kv-row">
            <span class="ar-kv-k">排除（OR）</span>
            <span class="ar-kv-v">支持正则表达式；<strong>任意一条命中</strong>即过滤该条目，可叠加勾选「全局排除」。</span>
          </div>
          <div id="subgroup-rules" class="ar-kv-row">
            <span class="ar-kv-k">限定字幕组</span>
            <span class="ar-kv-v ar-kv-flex">
              <span>使用 <code>&#123;&#123;字幕组名&#125;&#125;:正则</code> 仅对同名主/备用字幕组生效，例如 <code>&#123;&#123;ANi&#125;&#125;:1080[Pp]</code></span>
              <button
                type="button"
                class="ar-copy-btn"
                :class="{ 'is-copied': copiedKey === 'sub' }"
                @click="copyText('{{ANi}}:1080[Pp]', 'sub')"
              >
                {{ copiedKey === 'sub' ? '已复制' : '复制示例' }}
              </button>
            </span>
          </div>
          <div id="custom-episode" class="ar-kv-row">
            <span class="ar-kv-k">自定义集数规则</span>
            <span class="ar-kv-v">默认规则无法识别集数时可手动编写提取正则，见 <a href="/custom-episode">自定义集数匹配规则 →</a></span>
          </div>
        </div>
      </div>

      <!-- 自定义与开关 -->
      <div v-show="activeTab === 'custom'" class="ar-pane">
        <div class="ar-kv-list">
          <div class="ar-kv-row">
            <span class="ar-kv-k">自定义路径</span>
            <span class="ar-kv-v">可单独覆盖全局 <a href="/config/download/#save-path">下载保存位置</a>、<a href="/config/notification#openlist-upload">OpenList 上传路径</a> 与 <a href="/config/basic/rss#completed-migration">完结迁移路径</a>。</span>
          </div>
          <div class="ar-kv-row">
            <span class="ar-kv-k">重命名 / 标签 / 优先保留</span>
            <span class="ar-kv-v">支持订阅级 <a href="/config/basic/rename#rename-template">重命名模板</a>、下载器任务标签与 qBittorrent <a href="/config/download/#priority-keywords">优先保留</a> 关键词（可从全局导入后微调）。</span>
          </div>
          <div class="ar-kv-row">
            <span class="ar-kv-k">独立开关</span>
            <span class="ar-kv-v">在「自定义 → 其它」可单独开关通知（含通知驱动的文件移动与 OpenList 上传）、摸鱼检测与完结迁移（后两者仍依赖全局开关开启）。</span>
          </div>
          <div class="ar-kv-row">
            <span class="ar-kv-k">遗漏检测</span>
            <span class="ar-kv-v">检测最小与最大集数间是否缺集并发送通知；缺集大于 10 集时视为疑似误判不通知。</span>
          </div>
          <div class="ar-kv-row">
            <span class="ar-kv-k">只下载最新集 / 启用</span>
            <span class="ar-kv-v">仅拉取最新及同日发布条目（详见 <a href="/config/basic/add#download-new">只下载最新集</a>）；关闭「启用」可暂停订阅。</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 重复订阅处理 -->
    <div id="duplicate-subscriptions" class="ar-card">
      <div class="ar-card-head">
        <div class="ar-head-copy">
          <h3>重复订阅处理</h3>
          <p>订阅 ID 相同，或「标题 + 季」同时相同时视为重复，默认不覆盖已有订阅。</p>
        </div>
      </div>
      <div class="ar-kv-list">
        <div class="ar-kv-row">
          <span class="ar-kv-k">WebUI</span>
          <span class="ar-kv-v">检测到重复后会弹窗询问是否覆盖；取消则保留原订阅。</span>
        </div>
        <div class="ar-kv-row">
          <span class="ar-kv-k">HTTP API</span>
          <span class="ar-kv-v">调用 <code>POST /api/addAni</code> 时 <code>override</code> 默认为 <code>false</code>，仅显式传入 <code>override=true</code> 才覆盖。</span>
        </div>
        <div class="ar-kv-row">
          <span class="ar-kv-k">MCP 工具</span>
          <span class="ar-kv-v"><code>add_subscription</code> 不提供覆盖参数，修改已有订阅请使用 <code>edit_subscription</code>。</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'

const tabs = [
  {key: 'basic', label: '基础与源'},
  {key: 'filter', label: '匹配与筛选'},
  {key: 'custom', label: '自定义与开关'},
]

const activeTab = ref('basic')
const copiedKey = ref('')
let timer = null

const copyText = async (text, key) => {
  try {
    await navigator.clipboard.writeText(text)
    copiedKey.value = key
    clearTimeout(timer)
    timer = setTimeout(() => {
      copiedKey.value = ''
    }, 1500)
  } catch {
    // 忽略剪贴板权限异常
  }
}
</script>

<style scoped>
.ar-wrap {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 1rem 0 1.5rem;
}

.ar-quick-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.8rem;
}

.ar-quick-card {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  padding: 0.85rem 0.95rem;
  border-radius: 12px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  text-decoration: none;
  transition: border-color 0.16s ease, transform 0.16s ease;
}

.ar-quick-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-1px);
}

.ar-icon {
  color: var(--vp-c-brand-1);
  margin-top: 2px;
  flex-shrink: 0;
}

.ar-quick-card strong {
  display: block;
  font-size: 0.86rem;
  color: var(--vp-c-text-1);
  margin-bottom: 0.15rem;
}

.ar-quick-card span {
  display: block;
  font-size: 0.76rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.ar-card {
  padding: var(--ani-doc-card-padding, 20px 22px);
  border-radius: var(--ani-doc-card-radius, 14px);
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.ar-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.9rem;
  flex-wrap: wrap;
  margin-bottom: 0.9rem;
}

.ar-head-copy h3 {
  margin: 0 0 0.25rem;
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.ar-head-copy p {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.ar-tabs {
  display: inline-flex;
  gap: 0.25rem;
  padding: 0.22rem;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
}

.ar-tab {
  height: 30px;
  padding: 0 0.72rem;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.81rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.16s ease, color 0.16s ease;
}

.ar-tab:hover {
  color: var(--vp-c-text-1);
}

.ar-tab.is-active {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.ar-pane {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.ar-kv-list {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  overflow: hidden;
}

.ar-kv-row {
  display: grid;
  grid-template-columns: 124px minmax(0, 1fr);
  gap: 0.75rem;
  padding: 0.62rem 0.85rem;
  font-size: 0.84rem;
  line-height: 1.55;
  border-bottom: 1px solid var(--ani-border);
}

.ar-kv-row:last-child {
  border-bottom: none;
}

.ar-kv-k {
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.ar-kv-v {
  color: var(--vp-c-text-2);
  word-break: break-word;
}

.ar-kv-v a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 500;
}

.ar-kv-v a:hover {
  text-decoration: underline;
}

.ar-kv-flex {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.ar-copy-btn {
  height: 24px;
  padding: 0 0.6rem;
  border-radius: 6px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  color: var(--vp-c-text-2);
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.ar-copy-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.ar-copy-btn.is-copied {
  border-color: #22c55e;
  color: #16a34a;
}

.ar-wrap code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.82em;
  padding: 0.1rem 0.34rem;
  border-radius: 5px;
  background: var(--ani-inline-code-bg);
  color: var(--vp-c-text-1);
}

@media (max-width: 760px) {
  .ar-quick-grid {
    grid-template-columns: 1fr;
  }

  .ar-kv-row {
    grid-template-columns: 1fr;
    gap: 0.22rem;
  }
}
</style>

<style>
.ar-wrap {
  --ani-border: rgba(15, 23, 42, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.68);
  --ani-surface-muted: rgba(15, 23, 42, 0.032);
  --ani-inline-code-bg: rgba(15, 23, 42, 0.065);
}

html.dark .ar-wrap {
  --ani-border: rgba(255, 255, 255, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.055);
  --ani-surface-muted: rgba(10, 12, 18, 0.36);
  --ani-inline-code-bg: rgba(255, 255, 255, 0.08);
}

html.dark .ar-wrap .ar-copy-btn.is-copied {
  color: #4ade80;
}
</style>
