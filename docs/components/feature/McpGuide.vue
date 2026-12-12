<template>
  <div class="mc-wrap vp-raw">
    <!-- 连接配置 -->
    <div id="connection" class="mc-card">
      <div class="mc-card-head">
        <div class="mc-head-copy">
          <h3>连接配置</h3>
          <p>支持所有 Streamable HTTP 协议的 MCP 客户端；工具精确 Schema 以客户端自动发现结果为准。</p>
        </div>
        <button
          type="button"
          class="mc-copy-btn"
          :class="{ 'is-copied': copiedKey === 'mcp-json' }"
          @click="copyText(mcpJsonSnippet, 'mcp-json')"
        >
          {{ copiedKey === 'mcp-json' ? '已复制 JSON' : '复制客户端配置' }}
        </button>
      </div>

      <div class="mc-kv-list">
        <div class="mc-kv-row">
          <span class="mc-kv-k">启用开关</span>
          <span class="mc-kv-v">环境变量 <code>MCP_ENABLED=true</code> 或启动参数 <code>--mcp-enabled=true</code></span>
        </div>
        <div class="mc-kv-row">
          <span class="mc-kv-k">传输与端点</span>
          <span class="mc-kv-v"><code>Streamable HTTP</code> · <code>http://你的地址:7789/api/mcp</code>（反代子路径需含前缀）</span>
        </div>
        <div class="mc-kv-row">
          <span class="mc-kv-k">鉴权 Header</span>
          <span class="mc-kv-v"><code>api-key: 你的APIKey</code>（在 <a href="/config/security#api-key">安全设置</a> 中复制）</span>
        </div>
        <div class="mc-kv-row">
          <span class="mc-kv-k">建议超时</span>
          <span class="mc-kv-v">请求超时 <code>30s</code> · 执行超时 <code>300s</code>（搜索与解析受源站网络影响）</span>
        </div>
      </div>
    </div>

    <!-- 工具列表（按分类筛选） -->
    <div class="mc-card">
      <div class="mc-card-head">
        <div class="mc-head-copy">
          <h3>可用工具（{{ filteredTools.length }} / {{ tools.length }}）</h3>
          <p>点击工具名称一键复制；普通 REST 接口参数不可直接用于 MCP 工具。</p>
        </div>
        <div class="mc-tabs" role="tablist" aria-label="MCP 工具分类">
          <button
            v-for="cat in categories"
            :key="cat.key"
            type="button"
            role="tab"
            class="mc-tab"
            :class="{ 'is-active': activeCat === cat.key }"
            :aria-selected="activeCat === cat.key"
            @click="activeCat = cat.key"
          >
            {{ cat.label }}
          </button>
        </div>
      </div>

      <div class="mc-tool-grid">
        <div v-for="tool in filteredTools" :key="tool.name" class="mc-tool-item">
          <div class="mc-tool-top">
            <button
              type="button"
              class="mc-tool-name"
              :class="{ 'is-copied': copiedKey === tool.name }"
              :title="`点击复制 ${tool.name}`"
              @click="copyText(tool.name, tool.name)"
            >
              <code>{{ tool.name }}</code>
            </button>
            <span class="mc-tool-cat">{{ tool.catLabel }}</span>
          </div>
          <p class="mc-tool-desc">{{ tool.desc }}</p>
        </div>
      </div>
    </div>

    <!-- 增改删流程 -->
    <div class="mc-card">
      <div class="mc-card-head">
        <div class="mc-head-copy">
          <h3>标准操作流程</h3>
          <p>按推荐顺序调用，避免重复订阅报错或覆盖丢失字段。</p>
        </div>
        <div class="mc-tabs" role="tablist" aria-label="操作流程">
          <button
            type="button"
            role="tab"
            class="mc-tab"
            :class="{ 'is-active': flowTab === 'add' }"
            :aria-selected="flowTab === 'add'"
            @click="flowTab = 'add'"
          >
            添加订阅
          </button>
          <button
            type="button"
            role="tab"
            class="mc-tab"
            :class="{ 'is-active': flowTab === 'edit' }"
            :aria-selected="flowTab === 'edit'"
            @click="flowTab = 'edit'"
          >
            编辑订阅
          </button>
          <button
            type="button"
            role="tab"
            class="mc-tab"
            :class="{ 'is-active': flowTab === 'delete' }"
            :aria-selected="flowTab === 'delete'"
            @click="flowTab = 'delete'"
          >
            删除订阅
          </button>
        </div>
      </div>

      <div v-show="flowTab === 'add'" class="mc-flow-pane">
        <ol class="mc-flow-list">
          <li>调用 <code>search_*</code> 与 <code>get_*_groups</code> 找到目标番剧与字幕组 RSS。</li>
          <li>调用 <code>rss_to_subscription</code>（<code>type</code> 为 <code>mikan</code> / <code>ani-bt</code> / <code>anime-garden</code> / <code>other</code>）生成完整订阅对象。</li>
          <li>调整标题、季、集数偏移、匹配规则与备用 RSS，调用 <code>preview_subscription_items</code> 验证结果。</li>
          <li>将完整对象传给 <code>add_subscription</code> 完成添加（同 ID 或同标题 + 同季会拒绝，详见 <a href="/add-rss#duplicate-subscriptions">重复订阅处理</a>）。</li>
        </ol>
      </div>

      <div v-show="flowTab === 'edit'" class="mc-flow-pane">
        <ol class="mc-flow-list">
          <li>先调用 <code>list_subscriptions</code> 获取目标订阅的<strong>完整对象</strong>。</li>
          <li>保留原 <code>id</code> 与未改动字段，仅修改需要调整的属性（非局部 Patch 接口）。</li>
          <li>若调整了 RSS、匹配/排除或偏移，建议先调 <code>preview_subscription_items</code> 确认后再传给 <code>edit_subscription</code>。</li>
        </ol>
      </div>

      <div v-show="flowTab === 'delete'" class="mc-flow-pane">
        <div class="mc-kv-list">
          <div class="mc-kv-row">
            <span class="mc-kv-k"><code>deleteFiles: false</code></span>
            <span class="mc-kv-v">默认行为：仅删除订阅记录，保留下载器任务与本地视频文件。</span>
          </div>
          <div class="mc-kv-row">
            <span class="mc-kv-k"><code>deleteFiles: true</code></span>
            <span class="mc-kv-v">连同下载器任务和本地视频文件一并删除；恢复订阅需提前导出 <a href="/config/basic/backup">备份</a>（备份不含视频）。</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {computed, ref} from 'vue'

const categories = [
  {key: 'all', label: '全部'},
  {key: 'search', label: '搜索与源'},
  {key: 'manage', label: '订阅管理'},
]

const tools = [
  {name: 'list_subscriptions', cat: 'manage', catLabel: '管理', desc: '查询已有订阅；支持 enabled=true/false 筛选，不传返回全部。'},
  {name: 'search_mikan', cat: 'search', catLabel: '搜索', desc: '搜索 Mikan 番剧，支持 text 关键词与 season 季度参数。'},
  {name: 'search_anibt', cat: 'search', catLabel: '搜索', desc: '获取 AniBT 番剧列表（当前不接收关键词参数）。'},
  {name: 'search_anime_garden', cat: 'search', catLabel: '搜索', desc: '获取 AnimeGarden 番剧列表（当前不接收关键词参数）。'},
  {name: 'get_mikan_groups', cat: 'search', catLabel: '字幕组', desc: '按 Mikan 番剧页面 URL 获取各字幕组 RSS。'},
  {name: 'get_anibt_groups', cat: 'search', catLabel: '字幕组', desc: '按 Bangumi 条目 ID 获取 AniBT 字幕组 RSS。'},
  {name: 'get_anime_garden_groups', cat: 'search', catLabel: '字幕组', desc: '按 Bangumi 条目 ID 获取 AnimeGarden 字幕组 RSS。'},
  {name: 'rss_to_subscription', cat: 'manage', catLabel: '解析', desc: '根据 RSS 与来源类型解析完整订阅，可附带 Bangumi 链接、字幕组与备用源。'},
  {name: 'preview_subscription_items', cat: 'manage', catLabel: '预览', desc: '传入完整订阅对象，预览匹配、排除与集数偏移处理后的条目。'},
  {name: 'add_subscription', cat: 'manage', catLabel: '写入', desc: '添加完整订阅对象，默认拒绝重复且不提供覆盖参数。'},
  {name: 'edit_subscription', cat: 'manage', catLabel: '写入', desc: '修改已有订阅，需提交保留原 id 的完整订阅对象。'},
  {name: 'delete_subscription', cat: 'manage', catLabel: '写入', desc: '按 ids 批量删除订阅；deleteFiles 默认 false。'},
]

const activeCat = ref('all')
const flowTab = ref('add')
const copiedKey = ref('')
let timer = null

const filteredTools = computed(() =>
  activeCat.value === 'all' ? tools : tools.filter((t) => t.cat === activeCat.value)
)

const mcpJsonSnippet = `{
  "mcpServers": {
    "ani-rss": {
      "type": "streamable-http",
      "url": "http://127.0.0.1:7789/api/mcp",
      "headers": {
        "api-key": "YOUR_API_KEY"
      }
    }
  }
}`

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
.mc-wrap {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 1rem 0 1.5rem;
}

.mc-card {
  padding: var(--ani-doc-card-padding, 20px 22px);
  border-radius: var(--ani-doc-card-radius, 14px);
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.mc-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.9rem;
  flex-wrap: wrap;
  margin-bottom: 0.9rem;
}

.mc-head-copy h3 {
  margin: 0 0 0.25rem;
  font-size: 1rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.mc-head-copy p {
  margin: 0;
  font-size: 0.84rem;
  color: var(--vp-c-text-2);
}

.mc-copy-btn {
  height: 30px;
  padding: 0 0.72rem;
  border-radius: 8px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  color: var(--vp-c-text-2);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.mc-copy-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.mc-copy-btn.is-copied {
  border-color: #22c55e;
  color: #16a34a;
}

.mc-tabs {
  display: inline-flex;
  gap: 0.25rem;
  padding: 0.22rem;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
}

.mc-tab {
  height: 30px;
  padding: 0 0.72rem;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.16s ease, color 0.16s ease;
}

.mc-tab:hover {
  color: var(--vp-c-text-1);
}

.mc-tab.is-active {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.mc-kv-list {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  overflow: hidden;
}

.mc-kv-row {
  display: grid;
  grid-template-columns: 126px minmax(0, 1fr);
  gap: 0.7rem;
  padding: 0.58rem 0.82rem;
  font-size: 0.83rem;
  line-height: 1.5;
  border-bottom: 1px solid var(--ani-border);
}

.mc-kv-row:last-child {
  border-bottom: none;
}

.mc-kv-k {
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.mc-kv-v {
  color: var(--vp-c-text-2);
  word-break: break-word;
}

.mc-kv-v a,
.mc-flow-list a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 500;
}

.mc-kv-v a:hover,
.mc-flow-list a:hover {
  text-decoration: underline;
}

.mc-tool-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.65rem;
}

.mc-tool-item {
  padding: 0.7rem 0.85rem;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
}

.mc-tool-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.3rem;
}

.mc-tool-name {
  padding: 0.14rem 0.44rem;
  border-radius: 6px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  font-weight: 650;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.mc-tool-name:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.mc-tool-name.is-copied {
  border-color: #22c55e;
  color: #16a34a;
}

.mc-tool-cat {
  font-size: 0.71rem;
  font-weight: 600;
  padding: 0.1rem 0.42rem;
  border-radius: 999px;
  background: var(--ani-inline-code-bg);
  color: var(--vp-c-text-2);
}

.mc-tool-desc {
  margin: 0;
  font-size: 0.8rem;
  line-height: 1.48;
  color: var(--vp-c-text-2);
}

.mc-flow-pane {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.mc-flow-list {
  margin: 0;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  font-size: 0.84rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.mc-wrap code:not(.mc-tool-name code) {
  font-family: var(--vp-font-family-mono);
  font-size: 0.82em;
  padding: 0.1rem 0.34rem;
  border-radius: 5px;
  background: var(--ani-inline-code-bg);
  color: var(--vp-c-text-1);
}

@media (max-width: 720px) {
  .mc-tool-grid {
    grid-template-columns: 1fr;
  }

  .mc-kv-row {
    grid-template-columns: 1fr;
    gap: 0.2rem;
  }
}
</style>

<style>
.mc-wrap {
  --ani-border: rgba(15, 23, 42, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.68);
  --ani-surface-muted: rgba(15, 23, 42, 0.032);
  --ani-inline-code-bg: rgba(15, 23, 42, 0.065);
}

html.dark .mc-wrap {
  --ani-border: rgba(255, 255, 255, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.055);
  --ani-surface-muted: rgba(10, 12, 18, 0.36);
  --ani-inline-code-bg: rgba(255, 255, 255, 0.08);
}

html.dark .mc-wrap .mc-copy-btn.is-copied,
html.dark .mc-wrap .mc-tool-name.is-copied {
  color: #4ade80;
}
</style>
