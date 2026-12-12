<template>
  <div ref="rootRef" class="ng-wrap vp-raw">
    <!-- 隐形锚点，兼容所有站内直链跳转 -->
    <span v-for="anchor in anchors" :id="anchor" :key="anchor" class="ng-anchor" aria-hidden="true" />

    <div class="ng-tabs" role="tablist" :aria-label="mode === 'channels' ? '消息渠道' : '自动处理'">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        role="tab"
        class="ng-tab"
        :class="{ 'is-active': activeKey === tab.key }"
        :aria-selected="activeKey === tab.key"
        @click="selectTab(tab.key)"
      >
        <span>{{ tab.label }}</span>
        <span v-if="tab.badge" class="ng-tab-badge">{{ tab.badge }}</span>
      </button>
    </div>

    <div v-if="current" class="ng-panel" role="tabpanel">
      <div class="ng-head">
        <div class="ng-head-left">
          <div class="ng-type-pill">通知类型：{{ current.typeName }}</div>
          <h3>{{ current.title }}</h3>
          <p v-if="current.summary" class="ng-summary" v-html="current.summary" />
        </div>
        <a
          v-if="current.docLink"
          :href="current.docLink.href"
          target="_blank"
          rel="noopener noreferrer"
          class="ng-doc-link"
        >
          {{ current.docLink.label }} ↗
        </a>
      </div>

      <!-- 前置步骤 -->
      <ol v-if="current.steps?.length" class="ng-steps">
        <li v-for="(step, idx) in current.steps" :key="idx" v-html="step" />
      </ol>

      <!-- 字段配置列表（采用独立 Grid，避免 .vp-doc table 样式串扰） -->
      <div v-if="current.fields?.length" class="ng-kv-list">
        <div class="ng-kv-head">
          <span>{{ current.fieldColTitle || '设置项' }}</span>
          <span>{{ current.descColTitle || '说明' }}</span>
        </div>
        <div v-for="row in current.fields" :key="row.name" class="ng-kv-row">
          <div class="ng-kv-key">
            <span class="ng-key-label" :class="{ 'is-mono': isAsciiKey(row.name) }">{{ row.name }}</span>
          </div>
          <div class="ng-kv-val">
            <span class="ng-kv-desc" v-html="row.desc" />
            <button
              v-if="row.copyValue"
              type="button"
              class="ng-inline-copy"
              :class="{ 'is-copied': copiedKey === `${current.key}-${row.name}` }"
              @click="copyText(row.copyValue, `${current.key}-${row.name}`)"
            >
              {{ copiedKey === `${current.key}-${row.name}` ? '已复制' : '复制' }}
            </button>
          </div>
        </div>
      </div>

      <!-- 代码 / 路径示例 -->
      <div v-if="current.example" class="ng-example">
        <div class="ng-example-head">
          <span>{{ current.example.title }}</span>
          <button
            type="button"
            class="ng-copy-btn"
            :class="{ 'is-copied': copiedKey === `${current.key}-example` }"
            @click="copyText(current.example.code, `${current.key}-example`)"
          >
            {{ copiedKey === `${current.key}-example` ? '已复制' : '复制' }}
          </button>
        </div>
        <pre><code>{{ current.example.code }}</code></pre>
      </div>

      <!-- 附加列表（如 Webhook 专用变量） -->
      <div v-if="current.extraTable" class="ng-extra-block">
        <div class="ng-extra-title">{{ current.extraTable.title }}</div>
        <div class="ng-kv-list">
          <div class="ng-kv-head">
            <span>{{ current.extraTable.col1 }}</span>
            <span>{{ current.extraTable.col2 }}</span>
          </div>
          <div v-for="row in current.extraTable.rows" :key="row.name" class="ng-kv-row">
            <div class="ng-kv-key">
              <code class="ng-var-pill">{{ row.name }}</code>
            </div>
            <div class="ng-kv-val">
              <span class="ng-kv-desc" v-html="row.desc" />
            </div>
          </div>
        </div>
      </div>

      <!-- 补充说明 / 注意事项 -->
      <div v-if="current.notes?.length" class="ng-notes">
        <div
          v-for="(note, idx) in current.notes"
          :key="idx"
          class="ng-note"
          :class="note.tone ? `is-${note.tone}` : ''"
        >
          <strong v-if="note.title">{{ note.title }}：</strong>
          <span v-html="note.text" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({
  mode: {
    type: String,
    required: true,
    validator: (v) => v === 'channels' || v === 'actions',
  },
})

const channelTabs = [
  {
    key: 'telegram',
    label: 'Telegram',
    typeName: 'TG 通知',
    title: 'Telegram Bot 通知',
    summary: '通过 Telegram 机器人向私聊、群组或群组话题推送番剧更新，支持附带封面图。',
    docLink: { label: 'BotFather 指南', href: 'https://core.telegram.org/bots/features#botfather' },
    steps: [
      '通过 <a href="https://core.telegram.org/bots/features#botfather" target="_blank" rel="noopener noreferrer">BotFather</a> 创建机器人，取得 Bot Token。',
      '向机器人发送一条消息；接收群组通知时，将机器人加入目标群组并在群内发送消息。',
      '填写 <code>Token</code>，点击 <code>ChatId</code> 旁的刷新按钮选择目标会话，或直接填入 ChatId。',
      '按需设置话题、图片和消息格式，点击「测试」验证。',
    ],
    fields: [
      { name: 'Api Host', desc: '默认 <code>https://api.telegram.org</code>，也可填写可用的反代服务地址', copyValue: 'https://api.telegram.org' },
      { name: 'Token', desc: 'BotFather 提供的 Bot Token' },
      { name: 'ChatId', desc: '接收消息的用户或群组 ID' },
      { name: '话题ID', desc: '群组话题（Topic）的 ID；<code>-1</code> 表示不指定话题' },
      { name: '图片', desc: '是否附带番剧封面' },
      { name: '格式', desc: '<code>None</code>、<code>Markdown</code> 或 <code>HTML</code>；模板内容需符合所选格式' },
    ],
  },
  {
    key: 'email',
    label: '邮箱 (SMTP)',
    typeName: '邮箱通知',
    title: 'SMTP 邮箱通知（含 QQ 邮箱示例）',
    summary: '支持任意标准 SMTP 服务商。「收件人邮箱」支持多个地址，用英文逗号或分号分隔（如 <code>first@example.com,second@example.com</code>），发件人与收件人可不同；「图片」控制是否附带番剧封面。',
    fieldColTitle: '设置项（QQ 邮箱示例）',
    descColTitle: '填写说明',
    fields: [
      { name: 'SMTP地址', desc: 'QQ 邮箱填写 <code>smtp.qq.com</code>', copyValue: 'smtp.qq.com' },
      { name: 'SMTP端口', desc: 'SSL 端口一般为 <code>465</code>', copyValue: '465' },
      { name: '发件人邮箱', desc: '例如 <code>你的QQ号@qq.com</code>' },
      { name: '密码', desc: '填写邮箱的 <strong>SMTP 授权码</strong>，不要填写网页登录密码' },
      { name: 'SSL / STARTTLS', desc: 'QQ 邮箱（465 端口）开启 <code>SSL</code>，关闭 <code>STARTTLS</code>' },
      { name: '收件人邮箱', desc: '接收通知的邮箱地址，多个地址用逗号或分号分隔' },
    ],
    notes: [
      {
        title: '获取 QQ 邮箱授权码',
        text: '在电脑浏览器打开 <a href="https://mail.qq.com" target="_blank" rel="noopener noreferrer">QQ 邮箱</a> → 设置 → POP3/IMAP/SMTP 服务，开启 SMTP 并生成授权码填入「密码」。其他邮箱请使用对应服务商提供的 SMTP 地址、端口与加密方式。',
      },
    ],
  },
  {
    key: 'serverchan',
    label: 'Server 酱',
    typeName: 'Server 酱',
    title: 'Server 酱 / Server 酱³',
    summary: '根据所使用的服务版本选择对应 <code>Type</code>，开启「事件标题」后消息标题会自动带上「开始下载」「下载完成」等事件名。',
    docLink: { label: 'Server 酱³ 文档', href: 'https://doc.sc3.ft07.com/' },
    fieldColTitle: 'Type',
    descColTitle: '需要填写',
    fields: [
      { name: 'ServerChan', desc: '<code>sendKey</code>：服务提供的推送密钥' },
      { name: 'ServerChan3', desc: '<code>apiUrl</code>：服务提供的完整推送地址' },
    ],
  },
  {
    key: 'bark',
    label: 'Bark',
    typeName: 'Bark 通知',
    title: 'Bark iOS 推送',
    summary: '轻量快速的 Apple 设备推送渠道，支持多设备 Key 与自定义提醒级别。',
    fields: [
      { name: 'ServerUrl', desc: 'Bark 服务地址，默认 <code>https://api.day.app</code>', copyValue: 'https://api.day.app' },
      { name: 'DeviceKeys', desc: '接收通知的设备 Key，支持添加多个' },
      { name: 'Group', desc: '通知分组，默认 <code>ani-rss</code>' },
      { name: 'Level', desc: '通知提示级别（如时效性、静音等）' },
      { name: 'Volume', desc: '提醒音量，范围 <code>1–10</code>' },
      { name: 'Use Markdown', desc: '位于 Other 中，开启后以 Markdown 格式发送通知' },
    ],
  },
  {
    key: 'astrbot',
    label: 'AstrBot',
    badge: 'v4.18+',
    typeName: 'AstrBot',
    title: 'AstrBot 机器人通知',
    summary: '通过 AstrBot 已连接的机器人向目标私聊或群聊发送通知，需要 AstrBot <strong>v4.18.0 及以上版本</strong>。',
    docLink: { label: 'AstrBot OpenAPI 文档', href: 'https://docs.astrbot.app/dev/openapi.html' },
    steps: [
      '在 AstrBot WebUI 的「设置 → OpenAPI」中创建 API Key，授予 <code>im</code> 权限；需发送封面时同时授予 <code>file</code> 权限。',
      '在目标私聊或群聊中向机器人发送 <code>/sid</code>，复制返回的完整 UMO。',
      '在 ANI-RSS 中填入下方配置并点击「测试」，确认目标会话收到消息。',
    ],
    fields: [
      { name: '服务地址', desc: 'ANI-RSS 可访问的 AstrBot 根地址（如 <code>http://192.168.1.10:6185</code>）；反代有子路径时保留前缀，<strong>无需</strong>添加 <code>/api/v1/im/message</code>' },
      { name: 'API Key', desc: '创建的密钥（如 <code>abk_xxx</code>），无需添加 <code>Bearer</code> 前缀' },
      { name: '目标 UMO', desc: '<code>/sid</code> 返回的完整会话标识，每条通知填写一个目标' },
      { name: '通知模版', desc: '默认 <code>${notification}</code>，也可使用 <a href="#template-variables">通知变量</a> 自定义正文' },
      { name: '发送图片', desc: '默认开启，将本地缓存的番剧封面与正文一同发送（需 <code>im</code> + <code>file</code> 权限）' },
    ],
    notes: [
      {
        text: '正文按文本发送，Markdown 显示效果取决于目标平台；无本地封面时仅发文本，封面上传失败时可关闭「发送图片」回退为纯文本通知。',
      },
    ],
  },
  {
    key: 'webhook',
    label: 'Webhook',
    typeName: 'WebHook',
    title: '自定义 HTTP Webhook',
    summary: '按目标接口要求自由构造 HTTP 请求，URL 与 Body 均支持模板变量替换。',
    fields: [
      { name: 'Method', desc: '<code>POST</code>、<code>GET</code>、<code>PUT</code> 或 <code>DELETE</code>' },
      { name: 'URL', desc: '目标服务的请求地址，可使用通知变量' },
      { name: 'Header', desc: '每行一个请求头，格式为 <code>名称: 值</code>' },
      { name: 'Body', desc: '请求正文，可使用通知变量' },
    ],
    example: {
      title: '纯文本接口示例',
      code: `Method: POST
Header: Content-Type: text/plain; charset=utf-8
Body:   \${notification}`,
    },
    extraTable: {
      title: 'Webhook 专用变量',
      col1: '变量',
      col2: '说明',
      rows: [
        { name: '${image}', desc: '番剧封面图片链接' },
        { name: '${imageBase64}', desc: '本地封面的 Base64 内容（不含前缀），在 Body 中使用；如需前缀可自行拼接 <code>data:image/png;base64,${imageBase64}</code> 或 <code>base64://${imageBase64}</code>' },
      ],
    },
    notes: [
      {
        tone: 'tip',
        title: 'JSON 请求提示',
        text: '发送 JSON 时需在 Header 添加 <code>Content-Type: application/json</code>。变量按纯文本替换，注意引号与换行需符合 JSON 语法，直接把多行 <code>${notification}</code> 放进 JSON 字符串可能导致正文解析失败。',
      },
    ],
  },
]

const actionTabs = [
  {
    key: 'emby',
    label: 'Emby / Jellyfin 刷新',
    typeName: 'Emby 媒体库刷新',
    title: 'Emby / Jellyfin 媒体库自动刷新',
    summary: '通常搭配「下载完成」状态使用，下载入库后自动通知 Emby（<strong>已兼容 Jellyfin</strong>）扫描指定媒体库。',
    steps: [
      '在 Emby 或 Jellyfin 的「控制台 → 高级 → API 密钥」中创建新密钥。',
      '填写 <code>EmbyHost</code>（例如 <code>http://192.168.1.10:8096</code>）与「Emby密钥」。',
      '点击「媒体库」旁的刷新按钮，拉取并勾选需要刷新的媒体库。',
      '按需设置「延迟」（单位：秒），用于等待文件移动或刮削完成后再触发扫描。',
    ],
    notes: [
      {
        text: '点击「测试」会立即请求刷新所选媒体库，测试时不会等待配置的延迟时间。',
      },
    ],
  },
  {
    key: 'shell',
    label: '执行外部程序',
    typeName: '执行外部程序',
    title: '执行自定义 Shell 命令',
    summary: '在 ANI-RSS 所在运行环境执行任意脚本或命令行工具，支持 <a href="#template-variables">通知变量</a> 与 <code>${comment}</code>。',
    fields: [
      { name: 'Shell', desc: '需要执行的命令，Windows 使用 <code>cmd.exe /c</code>，其他系统使用 <code>sh -c</code>' },
      { name: '存活限制', desc: '单位为秒，命令运行超过该时长后会尝试终止进程' },
    ],
    notes: [
      {
        tone: 'warn',
        title: '运行环境注意',
        text: '命令、路径和依赖均须在 ANI-RSS 当前运行环境中可用（Docker 部署时命令在容器内执行）。点击「测试」会<strong>实际执行</strong>填写的命令。',
      },
    ],
  },
  {
    key: 'file-move',
    label: '文件移动',
    badge: '需下载完成',
    typeName: '文件移动',
    title: '下载完成后自动移动 / 复制文件',
    summary: '将下载完成的番剧移至另一个本地目录，也可配合 CD2 等挂载目录写入网盘。通知状态必须勾选 <strong>「下载完成」</strong>。',
    fields: [
      { name: '目标位置', desc: '番剧的目标目录，支持 <a href="/config/download/#save-path">保存位置模板变量</a>' },
      { name: '目标位置（剧场版）', desc: 'OVA / 剧场版的目标目录' },
      { name: '复制模式', desc: '开启时保留源文件（适合继续做种）；关闭时复制成功后删除源文件' },
      { name: '删除旧的同集文件', desc: '清理目标目录中的同集旧版本，用于高画质洗版' },
    ],
    example: {
      title: '目标位置示例',
      code: '/CD2/115/Media/番剧/${title}/Season ${season}',
    },
    notes: [
      {
        tone: 'warn',
        title: 'qBittorrent 与目录权限',
        text: '使用 qBittorrent 时请务必开启「为不完整的文件添加扩展名 <code>.!qB</code>」，避免未下完的文件被误移；源目录和目标目录都需要对 ANI-RSS 进程可见（Docker 需做好目录映射）。',
      },
    ],
  },
  {
    key: 'openlist',
    label: 'OpenList 上传',
    badge: '需下载完成',
    typeName: 'OpenList 上传',
    title: '下载完成后上传至 OpenList',
    summary: '通知状态必须勾选 <strong>「下载完成」</strong>（没有单独的「OpenList 上传」事件）。OpenList 已不再作为下载工具提供，但此处的自动上传仍可正常使用。',
    fields: [
      { name: 'Host', desc: 'OpenList 的 HTTP 服务地址，例如 <code>http://192.168.1.10:5244</code>' },
      { name: 'ApiKey', desc: '在 OpenList 管理页面的「设置 → 其他 → 令牌」中获取' },
      { name: '上传位置', desc: 'OpenList 内的番剧目标路径，支持 <a href="/config/download/#save-path">保存位置模板变量</a>' },
      { name: '上传位置（剧场版）', desc: 'OpenList 内的 OVA / 剧场版目标路径' },
      { name: '上传完成后删除本地文件', desc: '上传成功后删除本地副本；需要保留本地或继续做种时请关闭' },
      { name: '删除旧的同集文件', desc: '清理上传目标中的同集旧版本，用于洗版' },
    ],
    example: {
      title: 'OpenList 上传路径示例',
      code: '/115/Media/番剧/${title}/Season ${season}',
    },
    notes: [
      {
        text: '单个订阅中开启「自定义上传」并填写路径后，会覆盖此处的全局上传位置。待上传的本地文件必须能被 ANI-RSS 读取。',
      },
    ],
  },
]

const hashMapChannels = {
  telegram: 'telegram',
  email: 'email',
  'qq-mail-password': 'email',
  serverchan: 'serverchan',
  bark: 'bark',
  astrbot: 'astrbot',
  webhook: 'webhook',
}

const hashMapActions = {
  emby: 'emby',
  shell: 'shell',
  'file-move': 'file-move',
  'openlist-upload': 'openlist',
}

const tabs = computed(() => (props.mode === 'channels' ? channelTabs : actionTabs))
const hashMap = computed(() => (props.mode === 'channels' ? hashMapChannels : hashMapActions))
const anchors = computed(() => Object.keys(hashMap.value))

const activeKey = ref(props.mode === 'channels' ? 'telegram' : 'emby')
const copiedKey = ref('')
const rootRef = ref(null)
let copyTimer = null

const current = computed(() => tabs.value.find((t) => t.key === activeKey.value) ?? tabs.value[0])

function isAsciiKey(name) {
  return /^[\x20-\x7E]+$/.test(name)
}

function selectTab(key) {
  activeKey.value = key
}

function syncFromHash() {
  if (typeof window === 'undefined') return
  const raw = decodeURIComponent(window.location.hash.replace(/^#/, ''))
  const mapped = hashMap.value[raw]
  if (mapped) {
    activeKey.value = mapped
    requestAnimationFrame(() => {
      rootRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }
}

async function copyText(text, key) {
  try {
    await navigator.clipboard.writeText(text)
    copiedKey.value = key
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copiedKey.value = ''
    }, 1500)
  } catch {
    // 忽略非安全上下文剪贴板权限异常
  }
}

onMounted(() => {
  syncFromHash()
  window.addEventListener('hashchange', syncFromHash)
})

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', syncFromHash)
  clearTimeout(copyTimer)
})
</script>

<style scoped>
.ng-wrap {
  position: relative;
  margin: 1rem 0 1.5rem;
  scroll-margin-top: 5.5rem;
}

.ng-anchor {
  position: absolute;
  top: -5.5rem;
  width: 0;
  height: 0;
  pointer-events: none;
}

.ng-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  padding: 0.35rem;
  margin-bottom: 0.85rem;
  border-radius: 12px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.ng-tab {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  height: 34px;
  padding: 0 0.85rem;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.15s ease, background-color 0.15s ease, border-color 0.15s ease;
}

.ng-tab:hover {
  color: var(--vp-c-text-1);
  background: var(--ani-surface-subtle);
}

.ng-tab.is-active {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border-color: rgba(217, 78, 42, 0.24);
}

.ng-tab-badge {
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--vp-c-text-2);
  background: var(--ani-surface-subtle);
  border: 1px solid var(--ani-border);
}

.ng-tab.is-active .ng-tab-badge {
  color: var(--vp-c-brand-1);
  border-color: rgba(217, 78, 42, 0.24);
}

.ng-panel {
  padding: var(--ani-doc-card-padding, 20px 22px);
  border-radius: var(--ani-doc-card-radius, 14px);
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(16px) saturate(150%);
  -webkit-backdrop-filter: blur(16px) saturate(150%);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.ng-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}

.ng-head-left {
  flex: 1;
  min-width: 0;
}

.ng-type-pill {
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 8px;
  margin-bottom: 0.45rem;
  border-radius: 6px;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.ng-head h3 {
  margin: 0;
  font-size: 1.12rem;
  font-weight: 720;
  color: var(--vp-c-text-1);
}

.ng-summary {
  margin: 0.45rem 0 0;
  font-size: 0.88rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.ng-doc-link {
  flex: none;
  display: inline-flex;
  align-items: center;
  height: 32px;
  padding: 0 0.78rem;
  border-radius: 8px;
  border: 1px solid var(--ani-border-strong);
  background: var(--ani-surface-subtle);
  color: var(--vp-c-text-1);
  font-size: 0.8rem;
  font-weight: 600;
  text-decoration: none;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.ng-doc-link:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.ng-steps {
  margin: 0;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  font-size: 0.87rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.ng-kv-list {
  border-radius: 12px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-subtle);
  overflow: hidden;
}

.ng-kv-head {
  display: grid;
  grid-template-columns: minmax(128px, 28%) minmax(0, 1fr);
  gap: 1rem;
  padding: 0.56rem 1rem;
  border-bottom: 1px solid var(--ani-border);
  font-size: 0.76rem;
  font-weight: 650;
  letter-spacing: 0.02em;
  color: var(--vp-c-text-2);
  background: rgba(15, 23, 42, 0.03);
}

.ng-kv-row {
  display: grid;
  grid-template-columns: minmax(128px, 28%) minmax(0, 1fr);
  gap: 1rem;
  align-items: baseline;
  padding: 0.72rem 1rem;
  border-bottom: 1px solid var(--ani-border);
  font-size: 0.86rem;
  line-height: 1.62;
  transition: background-color 0.14s ease;
}

.ng-kv-row:last-child {
  border-bottom: none;
}

.ng-kv-row:hover {
  background: rgba(15, 23, 42, 0.025);
}

.ng-kv-key {
  min-width: 0;
}

.ng-key-label {
  display: inline-block;
  font-size: 0.85rem;
  font-weight: 640;
  color: var(--vp-c-text-1);
}

.ng-key-label.is-mono {
  font-family: var(--vp-font-family-mono);
  font-size: 0.81rem;
  font-weight: 600;
}

.ng-var-pill {
  padding: 0.14rem 0.45rem !important;
  border-radius: 6px !important;
  color: var(--vp-c-brand-1) !important;
  background: var(--vp-c-brand-soft) !important;
  border-color: rgba(217, 78, 42, 0.22) !important;
}

.ng-kv-val {
  min-width: 0;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.65rem;
  color: var(--vp-c-text-2);
}

.ng-kv-desc {
  min-width: 0;
  flex: 1;
}

.ng-panel :deep(code) {
  padding: 0.1em 0.36em;
  border-radius: 5px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.82em;
  background: var(--ani-surface);
  border: 1px solid var(--ani-border);
  color: var(--vp-c-text-1);
}

.ng-panel :deep(a:not(.ng-doc-link)) {
  color: var(--vp-c-brand-1);
  font-weight: 600;
  text-decoration: none;
}

.ng-panel :deep(a:not(.ng-doc-link):hover) {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.ng-inline-copy {
  flex: none;
  padding: 0.12rem 0.5rem;
  border-radius: 6px;
  border: 1px solid var(--ani-border-strong);
  background: var(--ani-surface);
  color: var(--vp-c-text-2);
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.ng-inline-copy:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.ng-inline-copy.is-copied {
  border-color: #16a34a;
  color: #16a34a;
}

.ng-example {
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-subtle);
  overflow: hidden;
}

.ng-example-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.42rem 0.75rem;
  border-bottom: 1px solid var(--ani-border);
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.ng-copy-btn {
  padding: 0.16rem 0.55rem;
  border-radius: 6px;
  border: 1px solid var(--ani-border-strong);
  background: var(--ani-surface);
  color: var(--vp-c-text-2);
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
}

.ng-copy-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.ng-copy-btn.is-copied {
  border-color: #16a34a;
  color: #16a34a;
}

.ng-example pre {
  margin: 0;
  padding: 0.72rem 0.85rem;
  overflow-x: auto;
  font-family: var(--vp-font-family-mono);
  font-size: 0.8rem;
  line-height: 1.55;
  color: var(--vp-c-text-1);
}

.ng-example pre code {
  padding: 0;
  border: none;
  background: transparent;
}

.ng-extra-block {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.ng-extra-title {
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.ng-notes {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.ng-note {
  padding: 0.7rem 0.9rem;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-subtle);
  font-size: 0.84rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.ng-note strong {
  color: var(--vp-c-text-1);
}

.ng-note.is-tip {
  border-color: rgba(217, 78, 42, 0.24);
  background: var(--vp-c-brand-soft);
}

.ng-note.is-warn {
  border-color: rgba(234, 179, 8, 0.32);
  background: rgba(234, 179, 8, 0.09);
}

@media (max-width: 640px) {
  .ng-panel {
    padding: 1rem;
  }

  .ng-tab {
    height: 32px;
    padding: 0 0.65rem;
    font-size: 0.8rem;
  }

  .ng-kv-head {
    display: none;
  }

  .ng-kv-row {
    grid-template-columns: 1fr;
    gap: 0.25rem;
    padding: 0.7rem 0.85rem;
  }
}
</style>

<style>
html.dark .ng-tabs,
html.dark .ng-panel {
  background: var(--ani-doc-surface);
  border-color: var(--ani-doc-border);
}

html.dark .ng-kv-list,
html.dark .ng-example,
html.dark .ng-note:not(.is-tip):not(.is-warn),
html.dark .ng-doc-link {
  background: var(--ani-doc-surface-sub);
  border-color: var(--ani-doc-border);
}

html.dark .ng-kv-head {
  background: rgba(255, 255, 255, 0.035);
}

html.dark .ng-kv-row:hover {
  background: rgba(255, 255, 255, 0.03);
}

html.dark .ng-note.is-warn {
  border-color: rgba(250, 204, 21, 0.28);
  background: rgba(250, 204, 21, 0.08);
}
</style>
