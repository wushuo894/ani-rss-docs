<template>
  <div class="qs-wrap vp-raw">
    <!-- 顶部步骤条 -->
    <div class="qs-stepper" role="tablist" aria-label="快速开始步骤">
      <button
        v-for="(step, idx) in steps"
        :key="step.key"
        type="button"
        role="tab"
        class="qs-step-btn"
        :class="{ 'is-active': activeIdx === idx, 'is-done': activeIdx > idx }"
        :aria-selected="activeIdx === idx"
        @click="activeIdx = idx"
      >
        <span class="qs-step-num">
          <v-icon v-if="activeIdx > idx" icon="mdi-check" size="13" />
          <template v-else>{{ idx + 1 }}</template>
        </span>
        <span class="qs-step-label">{{ step.label }}</span>
      </button>
    </div>

    <!-- 主内容卡片 -->
    <div class="qs-panel" role="tabpanel">
      <!-- Step 1: 部署并登录 -->
      <div v-show="activeIdx === 0" class="qs-step-body">
        <div class="qs-head">
          <h3>选择部署方式并登录 Web UI</h3>
          <p>开始前请先准备好可用的下载器（推荐 <strong>qBittorrent</strong>，另支持 Transmission / Aria2）和具备读写权限的媒体目录。</p>
        </div>

        <div class="qs-deploy-grid">
          <a href="/deploy/desktop" class="qs-deploy-card">
            <div class="qs-deploy-top">
              <v-icon icon="mdi-laptop" size="20" class="qs-accent-icon" />
              <span class="qs-deploy-name">ani-rss-desktop 桌面端</span>
            </div>
            <p>Windows / macOS / Linux 图形化管理，自动管理 JDK 与服务进程。</p>
            <span class="qs-deploy-link">查看桌面端指南 →</span>
          </a>

          <a href="/deploy/docker" class="qs-deploy-card is-rec">
            <div class="qs-deploy-top">
              <v-icon icon="mdi-docker" size="20" class="qs-accent-icon" />
              <span class="qs-deploy-name">Docker 部署</span>
              <span class="qs-tag">推荐</span>
            </div>
            <p>适合 NAS、软路由与 Linux 服务器 24 小时稳定挂机追番。</p>
            <span class="qs-deploy-link">查看 Docker 教程 →</span>
          </a>

          <a href="/deploy/linux" class="qs-deploy-card">
            <div class="qs-deploy-top">
              <v-icon icon="mdi-linux" size="20" class="qs-accent-icon" />
              <span class="qs-deploy-name">Linux 系统服务</span>
            </div>
            <p>直接托管在 Linux 宿主机，一键注册为 systemd 后台服务。</p>
            <span class="qs-deploy-link">查看 Linux 文档 →</span>
          </a>
        </div>

        <div class="qs-info-bar">
          <div class="qs-info-item">
            <span class="qs-info-k">访问地址</span>
            <span class="qs-info-v">
              桌面端点击「打开 Web UI」；Docker / Linux 访问 <code>http://127.0.0.1:7789</code>
            </span>
          </div>
          <div class="qs-info-item">
            <span class="qs-info-k">默认登录</span>
            <span class="qs-info-v">
              用户名与密码均为 <code>admin</code>，首次登录后请前往 <strong>设置 → 安全</strong> 修改并点击「保存」（<a href="/config/security">安全设置</a>）。
            </span>
          </div>
        </div>
      </div>

      <!-- Step 2: 接入下载器与路径 -->
      <div v-show="activeIdx === 1" class="qs-step-body">
        <div class="qs-head">
          <h3>连接下载器并配置媒体保存目录</h3>
          <p>进入 <strong>设置 → 下载设置</strong>，以 qBittorrent 为例：先在其设置中开启 WebUI 并生成 <code>qbt_</code> 开头的 API 密钥。</p>
        </div>

        <div class="qs-kv-list">
          <div class="qs-kv-row">
            <span class="qs-kv-k">下载工具</span>
            <span class="qs-kv-v">选择 <code>qBittorrent</code>（Transmission / Aria2 按页面提示填写）</span>
          </div>
          <div class="qs-kv-row">
            <span class="qs-kv-k">地址</span>
            <span class="qs-kv-v">qBittorrent WebUI 地址，如 <code>http://192.168.1.10:8080</code>（须从 ANI-RSS 运行环境可达，跨容器勿填 <code>127.0.0.1</code>）</span>
          </div>
          <div class="qs-kv-row">
            <span class="qs-kv-k">ApiKey</span>
            <span class="qs-kv-v">填写 qBittorrent 生成的 <code>qbt_</code> 密钥（注意区分「设置 → 安全」中的 ANI-RSS 对外 API Key）</span>
          </div>
        </div>

        <div class="qs-path-grid">
          <div v-for="tpl in pathTemplates" :key="tpl.key" class="qs-path-card">
            <div class="qs-path-head">
              <span>{{ tpl.label }}</span>
              <button
                type="button"
                class="qs-copy-btn"
                :class="{ 'is-copied': copiedKey === tpl.key }"
                @click="copyText(tpl.value, tpl.key)"
              >
                {{ copiedKey === tpl.key ? '已复制' : '复制' }}
              </button>
            </div>
            <code class="qs-path-code">{{ tpl.value }}</code>
            <span class="qs-path-example">示例：{{ tpl.example }}</span>
          </div>
        </div>

        <div class="qs-note is-warn">
          <strong>Docker 挂载必须一致：</strong>ANI-RSS 与下载器需使用<strong>相同的容器内路径</strong>挂载同一宿主机媒体目录（例如均将 <code>/volume2/Media</code> 挂载为 <code>/Media</code>），否则重命名、跳过与刮削会失效。测试通过后请点击右上角 <strong>保存</strong>（<a href="/config/download/#save-path">更多路径变量</a>）。
        </div>
      </div>

      <!-- Step 3: 添加首个订阅 -->
      <div v-show="activeIdx === 2" class="qs-step-body">
        <div class="qs-head">
          <h3>添加第一部追番订阅</h3>
          <p>建议选一部近期有更新的番剧跑通流程，更多高级筛选见 <a href="/add-rss">添加订阅文档</a>。</p>
        </div>

        <ol class="qs-steps-list">
          <li>进入 <strong>订阅 → 添加 → 添加订阅</strong>，选择 <strong>Mikan / AniBT / AnimeGarden</strong> 浏览挑选作品与单个字幕组（或直接粘贴 RSS 链接）。</li>
          <li>核对解析出的 <strong>标题、季、集数偏移</strong>（如续作从第 13 集起编但希望按第 1 集记录，将集数偏移设为 <code>-12</code>）。</li>
          <li>点击 <strong>预览</strong>，确认识别的集数、重命名结果和保存目录无误。</li>
          <li>确认 <strong>启用</strong> 开关已打开，完成添加。</li>
        </ol>

        <div class="qs-mode-grid">
          <div class="qs-mode-card">
            <div class="qs-mode-title">
              <span class="qs-dot is-on" />
              <span>开启「只下载最新集」</span>
            </div>
            <p>仅拉取最新一集及同日发布条目，适合日常追新番。</p>
          </div>
          <div class="qs-mode-card">
            <div class="qs-mode-title">
              <span class="qs-dot is-off" />
              <span>关闭「只下载最新集」</span>
            </div>
            <p>拉取 RSS 列表内全部剧集；补整季旧番可使用 <a href="/collection">合集下载</a>。</p>
          </div>
        </div>
      </div>

      <!-- Step 4: 验证自动下载 -->
      <div v-show="activeIdx === 3" class="qs-step-body">
        <div class="qs-head">
          <h3>验证第一次自动下载</h3>
          <p>前往 <strong>设置 → 基本设置 → RSS 设置</strong> 确认 <strong>RSS 开关</strong> 已开启并保存，随后在订阅页点击 <strong>刷新</strong> 立即触发检测。</p>
        </div>

        <div class="qs-checklist">
          <label v-for="item in checklist" :key="item.key" class="qs-check-item" :class="{ 'is-checked': checked[item.key] }">
            <input v-model="checked[item.key]" type="checkbox" />
            <span class="qs-check-box">
              <v-icon v-if="checked[item.key]" icon="mdi-check" size="13" />
            </span>
            <div>
              <div class="qs-check-title">{{ item.title }}</div>
              <div class="qs-check-desc">{{ item.desc }}</div>
            </div>
          </label>
        </div>

        <div class="qs-next-head">接下来推荐配置</div>
        <div class="qs-next-grid">
          <a href="/config/basic/rename" class="qs-next-card">
            <strong>重命名与刮削</strong>
            <span>对接 Emby / Jellyfin / Plex 自动识别剧集</span>
          </a>
          <a href="/config/notification" class="qs-next-card">
            <strong>通知与自动处理</strong>
            <span>接入 Telegram / 邮箱 / Emby 刷新 / OpenList</span>
          </a>
          <a href="/config/basic/rss#back-rss" class="qs-next-card">
            <strong>备用 RSS 与洗版</strong>
            <span>多字幕组补全与高画质自动洗版</span>
          </a>
          <a href="/config/basic/backup" class="qs-next-card">
            <strong>备份与恢复</strong>
            <span>定期备份订阅与配置，迁移设备不丢失</span>
          </a>
        </div>
      </div>

      <!-- 底部翻步栏 -->
      <div class="qs-footer">
        <button type="button" class="qs-nav-btn" :disabled="activeIdx === 0" @click="activeIdx--">
          ← 上一步
        </button>
        <span class="qs-progress-text">{{ activeIdx + 1 }} / {{ steps.length }}</span>
        <button
          v-if="activeIdx < steps.length - 1"
          type="button"
          class="qs-nav-btn is-primary"
          @click="activeIdx++"
        >
          下一步 →
        </button>
        <a v-else href="/add-rss" class="qs-nav-btn is-primary">
          探索添加订阅 →
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import {reactive, ref} from 'vue'

const steps = [
  {key: 'deploy', label: '部署并登录'},
  {key: 'downloader', label: '接入下载器'},
  {key: 'subscribe', label: '添加首个订阅'},
  {key: 'verify', label: '验证自动下载'},
]

const pathTemplates = [
  {
    key: 'tv',
    label: '番剧保存位置',
    value: '/Media/番剧/${title}/Season ${season}',
    example: '/Media/番剧/葬送的芙莉莲/Season 1',
  },
  {
    key: 'ova',
    label: '剧场版保存位置',
    value: '/Media/剧场版/${title}',
    example: '/Media/剧场版/示例剧场版',
  },
]

const checklist = [
  {key: 'preview', title: '订阅预览有结果', desc: '预览中能看到解析出的剧集条目，且集数识别准确。'},
  {key: 'task', title: '下载器收到任务', desc: '在 ANI-RSS「下载」页或 qBittorrent 中出现对应任务并开始下载。'},
  {key: 'file', title: '文件落盘并重命名', desc: '下载完成后，目标目录中出现已按模板重命名的视频文件。'},
]

const activeIdx = ref(0)
const copiedKey = ref('')
const checked = reactive({preview: false, task: false, file: false})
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
.qs-wrap {
  margin: 1rem 0 1.5rem;
}

.qs-stepper {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.4rem;
  padding: 0.35rem;
  margin-bottom: 0.85rem;
  border-radius: 12px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.qs-step-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  height: 38px;
  padding: 0 0.65rem;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.83rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.15s ease, background-color 0.15s ease, border-color 0.15s ease;
}

.qs-step-btn:hover {
  color: var(--vp-c-text-1);
  background: var(--ani-surface-subtle);
}

.qs-step-btn.is-active {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border-color: rgba(217, 78, 42, 0.24);
}

.qs-step-num {
  flex: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.72rem;
  font-weight: 700;
  background: var(--ani-surface-subtle);
  border: 1px solid var(--ani-border);
}

.qs-step-btn.is-active .qs-step-num {
  color: #ffffff;
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
}

.qs-step-btn.is-done .qs-step-num {
  color: #ffffff;
  background: #16a34a;
  border-color: #16a34a;
}

.qs-panel {
  padding: var(--ani-doc-card-padding, 20px 22px);
  border-radius: var(--ani-doc-card-radius, 14px);
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(16px) saturate(150%);
  -webkit-backdrop-filter: blur(16px) saturate(150%);
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.qs-step-body {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.qs-head h3 {
  margin: 0;
  font-size: 1.12rem;
  font-weight: 720;
  color: var(--vp-c-text-1);
}

.qs-head p {
  margin: 0.4rem 0 0;
  font-size: 0.87rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.qs-panel :deep(code:not(.qs-path-code)) {
  padding: 0.08em 0.36em;
  border-radius: 5px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.82em;
  background: var(--ani-surface-subtle);
  border: 1px solid var(--ani-border);
  color: var(--vp-c-text-1);
}

.qs-panel a:not(.qs-deploy-card):not(.qs-next-card):not(.qs-nav-btn) {
  color: var(--vp-c-brand-1);
  font-weight: 600;
  text-decoration: none;
}

.qs-panel a:not(.qs-deploy-card):not(.qs-next-card):not(.qs-nav-btn):hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.qs-deploy-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.75rem;
}

.qs-deploy-card {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 1rem 1.05rem;
  border-radius: 12px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-subtle);
  text-decoration: none !important;
  transition: border-color 0.16s ease, transform 0.16s ease;
}

.qs-deploy-card.is-rec {
  border-color: rgba(217, 78, 42, 0.3);
}

.qs-deploy-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.qs-deploy-top {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.qs-accent-icon {
  color: var(--vp-c-brand-1);
}

.qs-deploy-name {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.qs-tag {
  margin-left: auto;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 650;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.qs-deploy-card p {
  margin: 0;
  font-size: 0.81rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.qs-deploy-link {
  margin-top: auto;
  padding-top: 0.3rem;
  font-size: 0.78rem;
  font-weight: 650;
  color: var(--vp-c-brand-1);
}

.qs-info-bar {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding: 0.9rem 1.05rem;
  border-radius: 12px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-subtle);
}

.qs-info-item {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.35rem 0.75rem;
  font-size: 0.84rem;
  line-height: 1.6;
}

.qs-info-k {
  flex: none;
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.qs-info-v {
  color: var(--vp-c-text-2);
}

.qs-kv-list {
  border-radius: 11px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-subtle);
  overflow: hidden;
}

.qs-kv-row {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr);
  gap: 0.85rem;
  padding: 0.65rem 0.95rem;
  border-bottom: 1px solid var(--ani-border);
  font-size: 0.84rem;
  line-height: 1.6;
}

.qs-kv-row:last-child {
  border-bottom: none;
}

.qs-kv-k {
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.qs-kv-v {
  color: var(--vp-c-text-2);
}

.qs-path-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

.qs-path-card {
  padding: 0.8rem 0.95rem;
  border-radius: 11px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-subtle);
  display: flex;
  flex-direction: column;
  gap: 0.38rem;
}

.qs-path-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.8rem;
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.qs-copy-btn {
  height: 22px;
  padding: 0 0.52rem;
  border-radius: 6px;
  border: 1px solid var(--ani-border-strong);
  background: var(--ani-surface);
  color: var(--vp-c-text-2);
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;
}

.qs-copy-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.qs-copy-btn.is-copied {
  border-color: #16a34a;
  color: #16a34a;
}

.qs-path-code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  word-break: break-all;
}

.qs-path-example {
  font-size: 0.75rem;
  color: var(--vp-c-text-2);
}

.qs-note.is-warn {
  padding: 0.72rem 0.95rem;
  border-radius: 10px;
  border: 1px solid rgba(234, 179, 8, 0.32);
  background: rgba(234, 179, 8, 0.09);
  font-size: 0.83rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.qs-note strong {
  color: var(--vp-c-text-1);
}

.qs-steps-list {
  margin: 0;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  font-size: 0.87rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.qs-steps-list strong {
  color: var(--vp-c-text-1);
}

.qs-mode-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

.qs-mode-card {
  padding: 0.85rem 0.95rem;
  border-radius: 11px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-subtle);
}

.qs-mode-title {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.85rem;
  font-weight: 680;
  color: var(--vp-c-text-1);
  margin-bottom: 0.3rem;
}

.qs-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.qs-dot.is-on {
  background: #16a34a;
}

.qs-dot.is-off {
  background: var(--vp-c-text-3);
}

.qs-mode-card p {
  margin: 0;
  font-size: 0.82rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.qs-checklist {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.qs-check-item {
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  padding: 0.75rem 0.95rem;
  border-radius: 11px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-subtle);
  cursor: pointer;
  transition: border-color 0.15s ease;
}

.qs-check-item input {
  display: none;
}

.qs-check-item.is-checked {
  border-color: rgba(22, 163, 74, 0.35);
}

.qs-check-box {
  flex: none;
  width: 20px;
  height: 20px;
  margin-top: 1px;
  border-radius: 6px;
  border: 1.5px solid var(--ani-border-strong);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.qs-check-item.is-checked .qs-check-box {
  background: #16a34a;
  border-color: #16a34a;
}

.qs-check-title {
  font-size: 0.87rem;
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.qs-check-desc {
  font-size: 0.81rem;
  color: var(--vp-c-text-2);
  margin-top: 0.15rem;
}

.qs-next-head {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-top: 0.2rem;
}

.qs-next-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.65rem;
}

.qs-next-card {
  display: flex;
  flex-direction: column;
  gap: 0.22rem;
  padding: 0.75rem 0.9rem;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-subtle);
  text-decoration: none !important;
  transition: border-color 0.15s ease, transform 0.15s ease;
}

.qs-next-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-1px);
}

.qs-next-card strong {
  font-size: 0.85rem;
  color: var(--vp-c-text-1);
}

.qs-next-card span {
  font-size: 0.78rem;
  color: var(--vp-c-text-2);
}

.qs-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 1rem;
  margin-top: 0.1rem;
  border-top: 1px solid var(--ani-border);
}

.qs-progress-text {
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  color: var(--vp-c-text-2);
}

.qs-nav-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 34px;
  padding: 0 0.9rem;
  border-radius: 8px;
  border: 1px solid var(--ani-border-strong);
  background: var(--ani-surface-subtle);
  color: var(--vp-c-text-1);
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none !important;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.qs-nav-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.qs-nav-btn.is-primary {
  border-color: transparent;
  background: var(--vp-c-brand-1);
  color: #ffffff;
}

.qs-nav-btn.is-primary:hover {
  background: var(--vp-c-brand-2);
  color: #ffffff;
}

@media (max-width: 720px) {
  .qs-stepper {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .qs-deploy-grid,
  .qs-path-grid,
  .qs-mode-grid,
  .qs-next-grid {
    grid-template-columns: 1fr;
  }

  .qs-kv-row {
    grid-template-columns: 1fr;
    gap: 0.2rem;
  }
}
</style>

<style>
html.dark .qs-stepper,
html.dark .qs-panel {
  background: var(--ani-doc-surface);
  border-color: var(--ani-doc-border);
}

html.dark .qs-deploy-card,
html.dark .qs-info-bar,
html.dark .qs-kv-list,
html.dark .qs-path-card,
html.dark .qs-mode-card,
html.dark .qs-check-item,
html.dark .qs-next-card,
html.dark .qs-nav-btn:not(.is-primary) {
  background: var(--ani-doc-surface-sub);
  border-color: var(--ani-doc-border);
}

html.dark .qs-note.is-warn {
  border-color: rgba(250, 204, 21, 0.28);
  background: rgba(250, 204, 21, 0.08);
}
</style>
