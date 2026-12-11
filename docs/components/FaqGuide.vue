<template>
  <div class="fq-wrap vp-raw">
    <!-- 顶部搜索与分类筛选 -->
    <div class="fq-toolbar">
      <div class="fq-search-row">
        <input
          v-model.trim="keyword"
          type="search"
          class="fq-search"
          placeholder="搜索问题关键词（如：qBittorrent、SSL、洗版、端口、VLC、NSFW）…"
        />
        <button type="button" class="fq-toggle-all" @click="toggleAll">
          {{ allExpanded ? '全部折叠' : '全部展开' }}
        </button>
      </div>

      <div class="fq-cats">
        <button
          v-for="cat in categories"
          :key="cat.key"
          type="button"
          class="fq-cat"
          :class="{ 'is-active': activeCat === cat.key }"
          @click="activeCat = cat.key"
        >
          {{ cat.label }}
          <span class="fq-cat-count">{{ countByCat(cat.key) }}</span>
        </button>
      </div>
    </div>

    <!-- FAQ 手风琴列表 -->
    <div v-show="filteredItems.length > 0" class="fq-list">
      <div
        v-for="item in filteredItems"
        :id="item.id"
        :key="item.id"
        class="fq-item"
        :class="{ 'is-open': isOpen(item.id) }"
      >
        <button
          type="button"
          class="fq-item-head"
          :aria-expanded="isOpen(item.id)"
          @click="toggleItem(item.id)"
        >
          <div class="fq-item-left">
            <span class="fq-cat-badge">{{ catLabelMap[item.cat] }}</span>
            <span class="fq-item-title">{{ item.title }}</span>
          </div>
          <span class="fq-chevron">{{ isOpen(item.id) ? '−' : '+' }}</span>
        </button>

        <div v-show="isOpen(item.id)" class="fq-item-body">
          <div v-if="item.warn" class="fq-warn" v-html="item.warn" />
          <div v-if="item.html" class="fq-prose" v-html="item.html" />

          <div v-if="item.bullets && item.bullets.length" class="fq-bullets">
            <ul>
              <li v-for="(b, i) in item.bullets" :key="i" v-html="b" />
            </ul>
          </div>

          <div v-if="item.commands && item.commands.length" class="fq-cmd-list">
            <div v-for="(cmd, i) in item.commands" :key="i" class="fq-cmd-box">
              <div class="fq-cmd-head">
                <span>{{ cmd.label }}</span>
                <button
                  type="button"
                  class="fq-copy-btn"
                  @click="copyText(cmd.code, `${item.id}-${i}`)"
                >
                  {{ copiedKey === `${item.id}-${i}` ? '已复制' : '复制' }}
                </button>
              </div>
              <pre class="fq-code"><code>{{ cmd.code }}</code></pre>
            </div>
          </div>

          <div v-if="item.images && item.images.length" class="fq-img-grid">
            <figure v-for="(img, i) in item.images" :key="i" class="fq-img-card">
              <img :src="img.src" :alt="img.caption" loading="lazy" />
              <figcaption>{{ img.caption }}</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </div>

    <div v-show="filteredItems.length === 0" class="fq-empty">
      没有找到匹配「<strong>{{ keyword }}</strong>」的常见问题，试试更换关键词或切换全部分类。
    </div>
  </div>
</template>

<script setup>
import {computed, onBeforeUnmount, onMounted, ref} from 'vue'
import qbDownloadsImg from '../image/qb-options-downloads.webp'
import qbSeedingImg from '../image/qb-options-seeding-limits.webp'
import winPortImg from '../image/PixPin_2026-02-26_01-20-56.webp'

const categories = [
  {key: 'all', label: '全部'},
  {key: 'download', label: '下载与 qB'},
  {key: 'rss', label: '集数与洗版'},
  {key: 'network', label: '网络与源'},
  {key: 'platform', label: '平台与播放'},
]

const catLabelMap = Object.fromEntries(categories.map((c) => [c.key, c.label]))

const items = [
  {
    id: 'qb-options',
    cat: 'download',
    title: 'qBittorrent 设置注意事项',
    warn: '<strong>切勿开启「做种后删除任务」：</strong>建议改为「停止任务」，否则可能尚未完成重命名/刮削任务就被提前删除。',
    bullets: [
      '下载设置：勾选 <code>为不完整的文件添加扩展名 .!qB</code>，并配置 <code>保存未完成的 torrent 到</code>。',
      '做种限制：到达分享率或时间后动作设为「停止任务」，交由 ANI-RSS 的「自动删除」统一清理。',
    ],
    images: [
      {src: qbDownloadsImg, caption: 'qBittorrent 下载设置推荐项'},
      {src: qbSeedingImg, caption: '做种限制设为「停止任务」'},
    ],
  },
  {
    id: 'qb-download-error',
    cat: 'download',
    title: 'qBittorrent 下载时出现错误',
    html: '大概率是目录写入权限不足：可将 qBittorrent 容器的 <code>PUID</code> / <code>PGID</code>（或 <code>GUID</code>）设为 <code>0</code>，或对媒体目录赋权；如仍异常请排查 qBittorrent 日志。',
    commands: [
      {label: '赋予媒体目录读写权限', code: 'chmod -R 777 /Media'},
    ],
  },
  {
    id: 'qb-config',
    cat: 'download',
    title: 'qBittorrent 未配置完成',
    html: '请逐项核对 <a href="/config/download/">下载设置</a> 中的下载器 <strong>地址、用户名、密码</strong> 与 <strong>下载保存位置</strong> 是否均已填写并保存。',
  },
  {
    id: 'qb-suite-compat',
    cat: 'download',
    title: '套件版 qBittorrent 与 Docker 版 ANI-RSS 路径兼容',
    html: '通过 Docker 挂载路径灵活对齐宿主机真实目录即可，具体配置思路参考 <a href="https://github.com/wushuo894/ani-rss/issues/611" target="_blank" rel="noopener noreferrer">GitHub Issue #611 ↗</a>。',
  },
  {
    id: 'auto-rename',
    cat: 'rss',
    title: '自动重命名不生效',
    bullets: [
      '使用 <strong>Aria2</strong> 时，ANI-RSS 与 Aria2 的 Docker 挂载路径必须一致。',
      '确保 <strong>qBittorrent</strong> 版本在 <code>4.6.11</code> 以上。',
      '确保 <a href="/config/basic/rename#rename-template">重命名模板</a> 中包含 <code>S${seasonFormat}E${episodeFormat}</code>（或 <code>S${season}E${episode}</code>）。',
    ],
  },
  {
    id: 'episode-error',
    cat: 'rss',
    title: '集数识别错误',
    bullets: [
      '开启 <a href="/add-rss#custom-episode">自定义集数规则</a>，前往 <a href="/custom-episode">在线集数正则测试器</a> 验证表达式。',
      '不熟悉正则可参考 <a href="https://www.runoob.com/regexp/regexp-tutorial.html" target="_blank" rel="noopener noreferrer">正则表达式教程 ↗</a> 或借助 AI 生成。',
    ],
  },
  {
    id: 'auto-skip',
    cat: 'rss',
    title: '自动跳过无法生效',
    html: '请确保 <strong>ANI-RSS</strong> 与 <strong>qBittorrent</strong> 的目录映射路径完全一致，且已开启「自动重命名」。',
  },
  {
    id: 'standby-rss-error',
    cat: 'rss',
    title: '开启备用 RSS 洗版后无法自动删除旧视频',
    bullets: [
      '确保 ANI-RSS 与 qBittorrent 的目录映射路径一致。',
      '<strong>关闭</strong> <a href="/config/basic/rss#auto-skip">自动跳过</a>。',
      '<strong>开启</strong> <a href="/config/download/#auto-delete">自动删除</a>。',
    ],
  },
  {
    id: 'download-v2',
    cat: 'rss',
    title: '不会自动下载某集的 v2 / v3 修正版并覆盖旧版',
    bullets: [
      '<strong>关闭</strong> <a href="/config/basic/rss#auto-skip">自动跳过</a>。',
      '<strong>开启</strong> <a href="/config/download/#auto-delete">自动删除</a>。',
    ],
  },
  {
    id: 'items-delete',
    cat: 'rss',
    title: '已手动删除视频，预览中仍显示本地存在',
    html: '进入订阅的预览界面，删除对应的种子缓存记录即可重新拉取。',
  },
  {
    id: 'missing-episode',
    cat: 'rss',
    title: '为什么没有第 X 集',
    bullets: [
      '先在浏览器确认源 RSS 链接中是否包含该集。',
      '检查全局排除与订阅级排除规则是否误杀了标题关键词。',
    ],
  },
  {
    id: 'ssl-error',
    cat: 'network',
    title: '网络超时、SSL 握手异常、DNS 解析出错',
    html: '常见报错 <code>SSLHandshakeException: Remote host terminated the handshake</code>。请前往 <a href="/config/proxy">代理设置</a> 启用 HTTP 代理，避免使用运营商默认 DNS。',
  },
  {
    id: 'update-error',
    cat: 'network',
    title: '为什么程序的自更新无法使用',
    html: '程序更新依赖 <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub ↗</a>，请检查当前网络连通性或配置代理与 GitHub Token。',
  },
  {
    id: 'nsfw',
    cat: 'network',
    title: '部分 NSFW 番剧无法解析',
    html: '请前往 <a href="/config/basic/bangumi">Bangumi 设置</a> 完成 Bangumi Token 授权后再重新解析。',
  },
  {
    id: 'macos-update',
    cat: 'platform',
    title: 'macOS 无法更新（Read-only file system）',
    html: '将程序拖入 <code>/Applications</code> 目录，然后在终端执行以下命令移除隔离属性并重启应用：',
    commands: [
      {label: '移除 macOS 隔离属性', code: 'xattr -cr /Applications/ani-rss.app'},
    ],
  },
  {
    id: 'windows-port-error',
    cat: 'platform',
    title: 'Windows 端口被占用（BindException）',
    html: '多为 Hyper-V 动态保留端口占用导致（可搜索「Hyper-V 随机占用端口」了解详情），可任选以下两种方式解决：',
    commands: [
      {
        label: '方案一：调整 Hyper-V 动态端口范围（管理员命令行执行后重启）',
        code: `netsh int ipv4 set dynamic tcp start=55000 num=10536
netsh int ipv6 set dynamic tcp start=55000 num=10536`,
      },
      {
        label: '方案二：在程序快捷方式目标后追加自定义端口参数',
        code: '--server.port=17789',
      },
    ],
    images: [
      {src: winPortImg, caption: 'Windows 快捷方式追加端口参数示例'},
    ],
  },
  {
    id: 'player',
    cat: 'platform',
    title: '无法调用 VLC / MPV 外部播放器',
    html: '内置与外部播放器用法见 <a href="/play">视频播放</a>；使用外部协议唤起需先在系统注册对应 URL Protocol：',
    bullets: [
      '<a href="https://github.com/northsea4/vlc-protocol" target="_blank" rel="noopener noreferrer">northsea4/vlc-protocol ↗</a>（VLC 协议注册）',
      '<a href="https://github.com/northsea4/mpvplay-protocol" target="_blank" rel="noopener noreferrer">northsea4/mpvplay-protocol ↗</a>（MPV 协议注册）',
    ],
  },
]

const keyword = ref('')
const activeCat = ref('all')
const openIds = ref(new Set(['qb-options', 'ssl-error', 'standby-rss-error']))
const copiedKey = ref('')
let copyTimer = null

const filteredItems = computed(() => {
  const q = keyword.value.toLowerCase()
  return items.filter((item) => {
    if (activeCat.value !== 'all' && item.cat !== activeCat.value) return false
    if (!q) return true
    const text = [
      item.title,
      item.html || '',
      item.warn || '',
      ...(item.bullets || []),
      ...(item.commands || []).map((c) => `${c.label} ${c.code}`),
    ]
      .join(' ')
      .toLowerCase()
    return text.includes(q)
  })
})

const allExpanded = computed(() => {
  return filteredItems.value.length > 0 && filteredItems.value.every((it) => openIds.value.has(it.id))
})

function countByCat(key) {
  if (key === 'all') return items.length
  return items.filter((it) => it.cat === key).length
}

function isOpen(id) {
  return openIds.value.has(id)
}

function toggleItem(id) {
  const next = new Set(openIds.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  openIds.value = next
}

function toggleAll() {
  const next = new Set(openIds.value)
  if (allExpanded.value) {
    filteredItems.value.forEach((it) => next.delete(it.id))
  } else {
    filteredItems.value.forEach((it) => next.add(it.id))
  }
  openIds.value = next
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
    // 忽略不支持剪贴板的环境
  }
}

// 监听 URL Hash 自动展开并定位到目标 FAQ 卡片
function openFromHash() {
  if (typeof window === 'undefined') return
  const hash = decodeURIComponent(window.location.hash.replace(/^#/, ''))
  if (!hash) return
  const matched = items.find((it) => it.id === hash)
  if (!matched) return
  activeCat.value = 'all'
  keyword.value = ''
  const next = new Set(openIds.value)
  next.add(matched.id)
  openIds.value = next
  requestAnimationFrame(() => {
    document.getElementById(matched.id)?.scrollIntoView({behavior: 'smooth', block: 'start'})
  })
}

onMounted(() => {
  openFromHash()
  window.addEventListener('hashchange', openFromHash)
})

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', openFromHash)
})
</script>

<style scoped>
.fq-wrap {
  --fq-surface: rgba(255, 255, 255, 0.68);
  --fq-surface-sub: rgba(15, 23, 42, 0.032);
  --fq-border: rgba(15, 23, 42, 0.09);
  --fq-text: #1c1c1e;
  --fq-text-muted: #52525b;
  --fq-accent: #e05a2b;
  --fq-accent-soft: rgba(224, 90, 43, 0.1);
  --fq-accent-border: rgba(224, 90, 43, 0.32);

  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 16px 0 24px;
  color: var(--fq-text);
  font-size: 14px;
  line-height: 1.65;
}

.fq-toolbar {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
  border-radius: 14px;
  background: var(--fq-surface);
  border: 1px solid var(--fq-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.fq-search-row {
  display: flex;
  gap: 8px;
}

.fq-search {
  flex: 1;
  min-width: 0;
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid var(--fq-border);
  background: var(--fq-surface-sub);
  color: var(--fq-text);
  font-size: 13.5px;
}

.fq-search:focus {
  outline: none;
  border-color: var(--fq-accent);
}

.fq-toggle-all {
  flex: none;
  padding: 7px 12px;
  border-radius: 10px;
  border: 1px solid var(--fq-border);
  background: var(--fq-surface-sub);
  color: var(--fq-text-muted);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.fq-cats {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.fq-cat {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: 999px;
  border: 1px solid var(--fq-border);
  background: var(--fq-surface-sub);
  color: var(--fq-text-muted);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.fq-cat.is-active {
  background: var(--fq-accent-soft);
  border-color: var(--fq-accent-border);
  color: var(--fq-accent);
}

.fq-cat-count {
  font-size: 11px;
  opacity: 0.8;
  font-family: var(--vp-font-family-mono);
}

.fq-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fq-item {
  border-radius: 14px;
  background: var(--fq-surface);
  border: 1px solid var(--fq-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
  overflow: hidden;
  scroll-margin-top: 84px;
}

.fq-item.is-open {
  border-color: var(--fq-accent-border);
}

.fq-item-head {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 16px;
  border: none;
  background: transparent;
  color: var(--fq-text);
  text-align: left;
  cursor: pointer;
}

.fq-item-left {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  flex-wrap: wrap;
}

.fq-cat-badge {
  flex: none;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--fq-surface-sub);
  border: 1px solid var(--fq-border);
  color: var(--fq-text-muted);
  font-size: 11px;
  font-weight: 700;
}

.fq-item-title {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--fq-text);
}

.fq-chevron {
  flex: none;
  width: 22px;
  height: 22px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: var(--fq-surface-sub);
  color: var(--fq-accent);
  font-weight: 700;
  font-size: 15px;
}

.fq-item-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 0 16px 15px;
  font-size: 13.5px;
  color: var(--fq-text-muted);
}

.fq-prose :deep(a),
.fq-bullets :deep(a) {
  color: var(--fq-accent);
  font-weight: 600;
  text-decoration: none;
}

.fq-prose :deep(a:hover),
.fq-bullets :deep(a:hover) {
  text-decoration: underline;
}

.fq-prose :deep(code),
.fq-bullets :deep(code),
.fq-warn :deep(code) {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--fq-accent-soft);
  color: var(--fq-accent);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
}

.fq-bullets ul {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.fq-warn {
  padding: 9px 12px;
  border-radius: 9px;
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.28);
  font-size: 13px;
  color: var(--fq-text-muted);
}

.fq-warn :deep(strong) {
  color: var(--fq-text);
}

.fq-cmd-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fq-cmd-box {
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--fq-surface-sub);
  border: 1px solid var(--fq-border);
}

.fq-cmd-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
  font-size: 12px;
  font-weight: 600;
  color: var(--fq-text-muted);
}

.fq-copy-btn {
  padding: 2px 9px;
  border-radius: 7px;
  border: 1px solid var(--fq-accent-border);
  background: var(--fq-accent-soft);
  color: var(--fq-accent);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}

.fq-code {
  margin: 0;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--fq-surface);
  border: 1px solid var(--fq-border);
  overflow-x: auto;
  font-size: 12px;
  line-height: 1.65;
  font-family: var(--vp-font-family-mono);
  color: var(--fq-text);
}

.fq-img-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 10px;
}

.fq-img-card {
  margin: 0;
  padding: 8px;
  border-radius: 10px;
  background: var(--fq-surface-sub);
  border: 1px solid var(--fq-border);
}

.fq-img-card img {
  display: block;
  width: 100%;
  max-height: 240px;
  object-fit: contain;
  border-radius: 6px;
}

.fq-img-card figcaption {
  margin-top: 6px;
  font-size: 12px;
  text-align: center;
  color: var(--fq-text-muted);
}

.fq-empty {
  padding: 28px 16px;
  border-radius: 14px;
  background: var(--fq-surface);
  border: 1px solid var(--fq-border);
  text-align: center;
  color: var(--fq-text-muted);
}
</style>

<style>
html.dark .fq-wrap {
  --fq-surface: rgba(255, 255, 255, 0.055);
  --fq-surface-sub: rgba(10, 12, 18, 0.36);
  --fq-border: rgba(255, 255, 255, 0.09);
  --fq-text: #f4f4f6;
  --fq-text-muted: #a8a8b3;
  --fq-accent: #ff7a45;
  --fq-accent-soft: rgba(255, 122, 69, 0.16);
  --fq-accent-border: rgba(255, 122, 69, 0.36);
}
</style>
