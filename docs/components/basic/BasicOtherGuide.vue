<template>
  <div class="bo-wrap vp-raw">
    <!-- 外部服务与快捷入口 -->
    <div class="bo-card">
      <div class="bo-card-head">
        <h3>外部源与 Token</h3>
        <p>配置 Mikan 镜像域名与 GitHub API 访问令牌；TMDB、Bangumi 与备份已移至独立子页。</p>
      </div>

      <div class="bo-kv-list">
        <div class="bo-kv-row">
          <span class="bo-kv-k">Mikan 域名</span>
          <span class="bo-kv-v">
            可填第三方镜像或自建地址，推荐镜像：
            <code>https://mikan.sakiko.de/</code>
            <button type="button" class="bo-copy-btn" @click="copyText('https://mikan.sakiko.de/', 'mikan')">
              {{ copiedKey === 'mikan' ? '已复制' : '复制' }}
            </button>
          </span>
        </div>
        <div class="bo-kv-row">
          <span class="bo-kv-k">GitHub Token</span>
          <span class="bo-kv-v">手动填入或点击「获取GithubToken」完成授权，用于访问 GitHub API（如检查版本更新）；需保存设置生效。</span>
        </div>
      </div>

      <div class="bo-jump-grid">
        <a href="/config/basic/scrape" class="bo-jump-card">
          <strong>TMDB API / 密钥</strong>
          <span>已移至「刮削设置」→</span>
        </a>
        <a href="/config/basic/bangumi" class="bo-jump-card">
          <strong>Bangumi Token</strong>
          <span>已移至「Bangumi 设置」→</span>
        </a>
        <a href="/config/basic/backup" class="bo-jump-card">
          <strong>自动备份与导入导出</strong>
          <span>已移至「备份与恢复」→</span>
        </a>
      </div>
    </div>

    <!-- Emby Webhook 自动点格子 -->
    <div id="emby-webhook" class="bo-card">
      <div class="bo-card-head">
        <div class="bo-head-copy">
          <h3>Emby Webhook（自动点格子）</h3>
          <p>在「其他」顶部可直接点击「<strong>复制 Emby 自动点格子 API</strong>」，再到 <strong>Emby → 设置 → 通知 → 添加通知</strong> 填入，配合 <a href="/config/basic/bangumi">Bangumi Token</a> 自动同步观看进度。</p>
        </div>
        <a href="/config/security#api-key" class="bo-sub-link">获取 API Key →</a>
      </div>

      <div class="bo-kv-list">
        <div class="bo-kv-row">
          <span class="bo-kv-k">名称</span>
          <span class="bo-kv-v"><code>bgm</code></span>
        </div>
        <div class="bo-kv-row">
          <span class="bo-kv-k">URL</span>
          <span class="bo-kv-v">
            <code>http://[IP]:7789/api/embyWebHook?api-key=[ApiKey]</code>
            <button
              type="button"
              class="bo-copy-btn"
              @click="copyText('http://[IP]:7789/api/embyWebHook?api-key=[ApiKey]', 'webhook')"
            >
              {{ copiedKey === 'webhook' ? '已复制' : '复制模板' }}
            </button>
          </span>
        </div>
        <div class="bo-kv-row">
          <span class="bo-kv-k">请求内容类型</span>
          <span class="bo-kv-v"><code>application/json</code></span>
        </div>
        <div class="bo-kv-row">
          <span class="bo-kv-k">Events 与范围</span>
          <span class="bo-kv-v">勾选 <code>播放</code>、<code>用户-标记为已播放</code>、<code>用户-标记为未播放</code>，媒体库范围选择 <code>番剧</code>。</span>
        </div>
      </div>

      <div class="bo-tip">
        <strong>最佳实践：</strong>保持 Emby 与 ANI-RSS 的媒体目录映射路径一致，可显著提升集数匹配准确率。
      </div>
    </div>

    <!-- ICS 日历订阅 -->
    <div id="ics-calendar" class="bo-card">
      <div class="bo-card-head">
        <h3>ICS 日历订阅</h3>
        <p>在「设置 → 基本设置 → 其他」点击「复制 ics」，粘贴到系统或第三方日历应用的「通过 URL 订阅」。</p>
      </div>

      <div class="bo-ics-box">
        <code>/api/calendar.ics?api-key=你的APIKey</code>
        <p>仅包含当前启用的订阅，按 <code>Asia/Shanghai</code> 首播日期生成（TV 按周重复，剧场版单次日程；不代表字幕组实际发布时间）。链接含 API Key 请妥善保管，重置密钥后需重新订阅。</p>
      </div>
    </div>

    <!-- 系统与维护 -->
    <div class="bo-card">
      <div class="bo-card-head">
        <h3>系统与维护设置</h3>
        <p>日志留存、自动更新、调试排错、缓存清理与 JVM 诊断入口。</p>
      </div>

      <div class="bo-kv-list">
        <div class="bo-kv-row">
          <span class="bo-kv-k">最大日志条数</span>
          <span class="bo-kv-v">支持选择 <code>128</code> / <code>256</code> / <code>512</code> 条上限，超出后自动清理旧日志。</span>
        </div>
        <div class="bo-kv-row">
          <span class="bo-kv-k">自动更新</span>
          <span class="bo-kv-v">每天 <code>06:00</code> 自动检查并升级；<strong>仅更新小版本号</strong>（如 <code>1.2.x</code>），不会跨主版本升级。</span>
        </div>
        <div class="bo-kv-row">
          <span class="bo-kv-k">调试模式</span>
          <span class="bo-kv-v">输出 <code>DEBUG</code> 级日志（含种子解析 JSON 与本地文件比对明细），便于定位集数或过滤异常。</span>
        </div>
        <div class="bo-kv-row">
          <span class="bo-kv-k">缓存清理</span>
          <span class="bo-kv-v">一键清理当前不再使用的临时缓存文件，释放磁盘空间。</span>
        </div>
        <div class="bo-kv-row">
          <span class="bo-kv-k">运行环境与 JVM</span>
          <span class="bo-kv-v">在 <strong>设置 → 关于</strong> 页面可实时查看堆/非堆内存、线程、GC 与启动参数，并支持「<strong>复制诊断信息</strong>」方便反馈排错。</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'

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
.bo-wrap {
  --bo-surface: rgba(255, 255, 255, 0.68);
  --bo-surface-sub: rgba(15, 23, 42, 0.032);
  --bo-border: rgba(15, 23, 42, 0.09);
  --bo-text: #1c1c1e;
  --bo-text-muted: #52525b;
  --bo-accent: #e05a2b;
  --bo-accent-soft: rgba(224, 90, 43, 0.1);
  --bo-accent-border: rgba(224, 90, 43, 0.32);

  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 16px 0 24px;
  color: var(--bo-text);
  font-size: 14px;
  line-height: 1.65;
}

.bo-card {
  padding: 20px 22px;
  border-radius: 16px;
  background: var(--bo-surface);
  border: 1px solid var(--bo-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
  scroll-margin-top: 84px;
}

.bo-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.bo-card-head h3,
.bo-head-copy h3 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: var(--bo-text);
}

.bo-card-head p,
.bo-head-copy p {
  margin: 0;
  font-size: 13.5px;
  color: var(--bo-text-muted);
}

.bo-head-copy a,
.bo-kv-v a {
  color: var(--bo-accent);
  font-weight: 600;
  text-decoration: none;
}

.bo-head-copy a:hover,
.bo-kv-v a:hover {
  text-decoration: underline;
}

.bo-sub-link {
  padding: 6px 12px;
  border-radius: 9px;
  border: 1px solid var(--bo-accent-border);
  background: var(--bo-accent-soft);
  color: var(--bo-accent);
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.bo-kv-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.bo-kv-row {
  display: grid;
  grid-template-columns: 148px minmax(0, 1fr);
  gap: 12px;
  align-items: baseline;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--bo-surface-sub);
  border: 1px solid var(--bo-border);
}

.bo-kv-k {
  font-size: 13px;
  font-weight: 700;
  color: var(--bo-text);
}

.bo-kv-v {
  font-size: 13px;
  color: var(--bo-text-muted);
}

.bo-kv-v code,
.bo-ics-box code {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--bo-accent-soft);
  color: var(--bo-accent);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
  word-break: break-all;
}

.bo-copy-btn {
  margin-left: 6px;
  padding: 2px 9px;
  border-radius: 7px;
  border: 1px solid var(--bo-accent-border);
  background: var(--bo-accent-soft);
  color: var(--bo-accent);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}

.bo-jump-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-top: 12px;
}

.bo-jump-card {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 10px 13px;
  border-radius: 10px;
  background: var(--bo-surface-sub);
  border: 1px solid var(--bo-border);
  text-decoration: none;
  transition: border-color 0.16s ease;
}

.bo-jump-card:hover {
  border-color: var(--bo-accent-border);
}

.bo-jump-card strong {
  font-size: 13px;
  color: var(--bo-text);
}

.bo-jump-card span {
  font-size: 12px;
  color: var(--bo-accent);
  font-weight: 600;
}

.bo-tip {
  margin-top: 12px;
  padding: 10px 13px;
  border-radius: 10px;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.26);
  font-size: 13px;
  color: var(--bo-text-muted);
}

.bo-tip strong {
  color: var(--bo-text);
}

.bo-ics-box {
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--bo-surface-sub);
  border: 1px solid var(--bo-border);
}

.bo-ics-box p {
  margin: 8px 0 0;
  font-size: 13px;
  color: var(--bo-text-muted);
}

@media (max-width: 720px) {
  .bo-kv-row,
  .bo-jump-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
html.dark .bo-wrap {
  --bo-surface: rgba(255, 255, 255, 0.055);
  --bo-surface-sub: rgba(10, 12, 18, 0.36);
  --bo-border: rgba(255, 255, 255, 0.09);
  --bo-text: #f4f4f6;
  --bo-text-muted: #a8a8b3;
  --bo-accent: #ff7a45;
  --bo-accent-soft: rgba(255, 122, 69, 0.16);
  --bo-accent-border: rgba(255, 122, 69, 0.36);
}
</style>
