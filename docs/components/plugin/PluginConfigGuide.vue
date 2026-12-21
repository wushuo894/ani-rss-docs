<template>
  <div class="pcg-wrap vp-raw">
    <!-- 插件类型总览 -->
    <div class="pcg-card">
      <div class="pcg-card-head">
        <div class="pcg-head-copy">
          <h3>支持的插件类型</h3>
          <p>入口：<strong>设置 → 插件</strong>（要求 <code>ani-rss &gt;= 4.0.0</code>），支持在不改动主程序的情况下扩展核心能力。</p>
        </div>
        <a href="/dev/plugin" class="pcg-head-link">插件开发指南 →</a>
      </div>

      <div class="pcg-type-grid">
        <div v-for="item in pluginTypes" :key="item.type" class="pcg-type-item">
          <div class="pcg-type-top">
            <strong>{{ item.title }}</strong>
            <code class="pcg-type-code">{{ item.type }}</code>
          </div>
          <p class="pcg-type-desc">{{ item.desc }}</p>
          <div class="pcg-type-entry">
            <span>使用入口</span>
            <strong>{{ item.entry }}</strong>
          </div>
        </div>
      </div>
    </div>

    <!-- 安装、更新与卸载 -->
    <div class="pcg-card">
      <div class="pcg-card-head">
        <div class="pcg-head-copy">
          <h3>安装、更新与卸载</h3>
          <p>默认从官方与社区插件源拉取索引，本地缓存保存在配置目录 <code>plugins.json</code>。</p>
        </div>
        <button
          type="button"
          class="pcg-copy-btn"
          :class="{ 'is-copied': copiedKey === 'source-url' }"
          @click="copyText(sourceUrl, 'source-url')"
        >
          {{ copiedKey === 'source-url' ? '已复制插件源' : '复制默认插件源' }}
        </button>
      </div>

      <div class="pcg-method-grid">
        <div class="pcg-method-box">
          <div class="pcg-method-head">
            <strong>方式一：插件市场在线管理</strong>
            <span class="pcg-badge is-rec">推荐</span>
          </div>
          <ol class="pcg-steps">
            <li>打开 <strong>设置 → 插件</strong>，按关键词、标签或状态筛选插件。</li>
            <li>点击 <strong>安装</strong> 从对应 GitHub Release 下载 <code>.jar</code> 至 <code>config/plugins/</code>。</li>
            <li>存在新版本时可单独更新，或点击右上角 <strong>一键更新全部</strong>。</li>
            <li>变更完成后点击顶部提示横幅中的 <strong>立即重启</strong> 生效。</li>
          </ol>
        </div>

        <div class="pcg-method-box">
          <div class="pcg-method-head">
            <strong>方式二：手动上传或放置 JAR</strong>
            <span class="pcg-badge">离线 / 自编译</span>
          </div>
          <ol class="pcg-steps">
            <li>在 <strong>设置 → 插件</strong> 点击 <strong>上传插件</strong>，直接上传本地 <code>.jar</code> 文件。</li>
            <li>或将 <code>.jar</code> 文件放入配置目录 <code>config/plugins/</code> 文件夹。</li>
            <li>系统会自动校验 <code>plugin.json</code> 清单与最低兼容版本 <code>minVersion</code>。</li>
            <li>重启 <code>ani-rss</code> 后即可在对应功能页使用。</li>
          </ol>
        </div>
      </div>

      <div class="pcg-warn">
        <strong>版本兼容性校验：</strong>若当前 <code>ani-rss</code> 版本低于插件声明的 <code>minVersion</code>，主程序会自动跳过加载并记录日志，避免引发异常。
      </div>
    </div>

    <!-- 官方插件一览 -->
    <div class="pcg-card">
      <div class="pcg-card-head">
        <div class="pcg-head-copy">
          <h3>官方插件一览</h3>
          <p>官方插件源码维护在 GitHub 聚合仓库，并同步收录至插件源供一键安装。</p>
        </div>
        <div class="pcg-head-links">
          <a href="https://github.com/wushuo894/ani-rss-plugins" target="_blank" rel="noopener noreferrer" class="pcg-head-link">官方插件仓库 ↗</a>
          <a href="https://github.com/wushuo894/ani-rss-plugins-sources" target="_blank" rel="noopener noreferrer" class="pcg-head-link">插件源仓库 ↗</a>
        </div>
      </div>

      <div class="pcg-official-grid">
        <div v-for="p in officialPlugins" :key="p.id" class="pcg-official-item">
          <div class="pcg-official-top">
            <strong>{{ p.name }}</strong>
            <span class="pcg-badge" :class="`is-${p.type}`">{{ p.typeLabel }}</span>
          </div>
          <code class="pcg-official-id">{{ p.id }}.jar</code>
          <p>{{ p.desc }}</p>
        </div>
      </div>
    </div>

    <!-- 恢复与备份提示 -->
    <div class="pcg-card">
      <div class="pcg-card-head">
        <div class="pcg-head-copy">
          <h3>WebUI 恢复与备份迁移</h3>
          <p>安装新的 WebUI 插件会自动替换旧的 WebUI 插件，保证同一时间仅生效一个前端。</p>
        </div>
      </div>

      <div class="pcg-kv-list">
        <div class="pcg-kv-row">
          <span class="pcg-kv-k">恢复默认 WebUI</span>
          <span class="pcg-kv-v">正常情况下在 <strong>设置 → 插件</strong> 卸载 WebUI 插件并重启即可；若前端异常无法进入设置页，手动删除 <code>config/plugins/</code> 下对应的 WebUI <code>.jar</code> 文件并重启即可恢复默认界面。</span>
        </div>
        <div class="pcg-kv-row">
          <span class="pcg-kv-k">备份与还原</span>
          <span class="pcg-kv-v">通过 <a href="/config/basic/backup">设置 → 基本设置 → 备份</a> 导出时会自动打包 <code>plugins/</code> 目录；导入包含插件的备份包后，请重启 <code>ani-rss</code> 使插件重新加载生效。</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'

const sourceUrl = 'https://ani-rss-plugins-sources.wushuo.top/plugins.json'
const copiedKey = ref('')

const pluginTypes = [
  {
    type: 'download',
    title: '下载器插件',
    desc: '扩展内置下载器列表（如 Gopeed），在下载设置中选择带有「插件」徽标的下载器即可使用。',
    entry: '设置 → 下载'
  },
  {
    type: 'notification',
    title: '通知插件',
    desc: '零前端代码扩展通知渠道或媒体库刷新动作，自动按插件清单渲染配置表单并支持测试发送。',
    entry: '设置 → 通知 → 插件'
  },
  {
    type: 'webui',
    title: 'WebUI 插件',
    desc: '优先挂载插件内的前端静态资源替换内置界面；同一时间仅允许生效一个 WebUI 插件。',
    entry: '重启后自动生效'
  }
]

const officialPlugins = [
  {
    id: 'ani-rss-plugin-gopeed',
    name: 'Gopeed',
    type: 'download',
    typeLabel: '下载器',
    desc: 'Gopeed（够快下载器）下载器插件，支持 Basic Auth 与 X-Api-Token 鉴权。'
  },
  {
    id: 'ani-rss-plugin-deluge',
    name: 'Deluge',
    type: 'download',
    typeLabel: '下载器',
    desc: 'Deluge Web UI JSON-RPC 下载器插件，支持种子/磁力下载、删除、重命名与修改路径。'
  },
  {
    id: 'ani-rss-plugin-feishu',
    name: '飞书机器人',
    type: 'notification',
    typeLabel: '通知',
    desc: '飞书自定义群机器人通知插件，支持普通文本消息与 HmacSHA256 签名校验。'
  },
  {
    id: 'ani-rss-plugin-wecom',
    name: '企业微信机器人',
    type: 'notification',
    typeLabel: '通知',
    desc: '企业微信群机器人通知插件，支持纯文本与 Markdown 消息格式。'
  },
  {
    id: 'ani-rss-plugin-dingtalk',
    name: '钉钉机器人',
    type: 'notification',
    typeLabel: '通知',
    desc: '钉钉自定义群机器人通知插件，支持纯文本、Markdown 与 HmacSHA256 加签校验。'
  },
  {
    id: 'ani-rss-plugin-discord',
    name: 'Discord',
    type: 'notification',
    typeLabel: '通知',
    desc: 'Discord Webhook 通知插件，支持纯文本与带番剧封面图的 Embed 富文本卡片。'
  },
  {
    id: 'ani-rss-plugin-ntfy',
    name: 'ntfy',
    type: 'notification',
    typeLabel: '通知',
    desc: 'ntfy 推送通知插件，支持官方与自托管服务、Token/Basic 鉴权、优先级与标签。'
  },
  {
    id: 'ani-rss-plugin-gotify',
    name: 'Gotify',
    type: 'notification',
    typeLabel: '通知',
    desc: 'Gotify 自托管推送通知插件，支持 App Token 鉴权与消息优先级。'
  },
  {
    id: 'ani-rss-plugin-pushplus',
    name: 'PushPlus',
    type: 'notification',
    typeLabel: '通知',
    desc: 'PushPlus（推送加）消息通知插件，支持多种模板、推送渠道与群组编码。'
  },
  {
    id: 'ani-rss-plugin-serverchan-max',
    name: 'ServerChan Max',
    type: 'notification',
    typeLabel: '通知',
    desc: 'Server酱 Max 通知插件，支持 scx-uid-token 自动路由、Markdown 正文、番剧封面与多标签。'
  },
  {
    id: 'ani-rss-plugin-plex',
    name: 'Plex 刷新',
    type: 'notification',
    typeLabel: '通知',
    desc: 'Plex 媒体库刷新插件，支持指定媒体库名称/ID、延迟刷新与强制刷新元数据。'
  },
  {
    id: 'ani-rss-plugin-desktop',
    name: '桌面端系统通知',
    type: 'notification',
    typeLabel: '通知',
    desc: '通过 ani-rss-desktop 弹出系统原生通知，零配置自动连接桌面端，支持番剧封面与静音模式。'
  }
]

const copyText = async (text, key) => {
  try {
    await navigator.clipboard.writeText(text)
    copiedKey.value = key
    setTimeout(() => {
      if (copiedKey.value === key) copiedKey.value = ''
    }, 1800)
  } catch {
    // 忽略不支持剪贴板的环境
  }
}
</script>

<style scoped>
.pcg-wrap {
  --pcg-surface: var(--ani-doc-surface);
  --pcg-surface-sub: var(--ani-doc-surface-sub);
  --pcg-border: var(--ani-doc-border);
  --pcg-text: var(--ani-doc-text);
  --pcg-text-muted: var(--ani-doc-text-muted);
  --pcg-accent: var(--ani-doc-accent);
  --pcg-accent-soft: var(--ani-doc-accent-soft);
  --pcg-accent-border: var(--ani-doc-accent-border);

  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 16px 0 24px;
  color: var(--pcg-text);
  font-size: 14px;
  line-height: 1.65;
}

.pcg-card {
  padding: var(--ani-doc-card-padding, 20px 22px);
  border-radius: var(--ani-doc-card-radius, 14px);
  background: var(--pcg-surface);
  border: 1px solid var(--pcg-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.pcg-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.pcg-head-copy h3 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: var(--pcg-text);
}

.pcg-head-copy p {
  margin: 0;
  font-size: 13.5px;
  color: var(--pcg-text-muted);
}

.pcg-head-links {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.pcg-head-link,
.pcg-copy-btn {
  display: inline-flex;
  align-items: center;
  padding: 5px 11px;
  border-radius: 8px;
  border: 1px solid var(--pcg-accent-border);
  background: var(--pcg-accent-soft);
  color: var(--pcg-accent);
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: opacity 0.16s ease, transform 0.16s ease;
}

.pcg-head-link:hover,
.pcg-copy-btn:hover {
  opacity: 0.88;
}

.pcg-copy-btn.is-copied {
  color: #10b981;
  border-color: rgba(16, 185, 129, 0.35);
  background: rgba(16, 185, 129, 0.12);
}

.pcg-wrap code {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--pcg-accent-soft);
  color: var(--pcg-accent);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
}

.pcg-type-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.pcg-official-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.pcg-type-item,
.pcg-official-item,
.pcg-method-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--pcg-surface-sub);
  border: 1px solid var(--pcg-border);
}

.pcg-type-top,
.pcg-official-top,
.pcg-method-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.pcg-type-top strong,
.pcg-official-top strong,
.pcg-method-head strong {
  font-size: 14.5px;
  color: var(--pcg-text);
}

.pcg-type-desc,
.pcg-official-item p {
  margin: 0;
  font-size: 13px;
  color: var(--pcg-text-muted);
  flex: 1;
}

.pcg-type-entry {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--pcg-border);
  font-size: 12px;
  color: var(--pcg-text-muted);
}

.pcg-type-entry strong {
  color: var(--pcg-text);
}

.pcg-method-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.pcg-steps {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  color: var(--pcg-text-muted);
}

.pcg-steps strong {
  color: var(--pcg-text);
}

.pcg-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
  background: var(--pcg-accent-soft);
  color: var(--pcg-accent);
}

.pcg-badge.is-rec,
.pcg-badge.is-notification {
  background: rgba(16, 185, 129, 0.14);
  color: #10b981;
}

.pcg-badge.is-download {
  background: rgba(59, 130, 246, 0.14);
  color: #3b82f6;
}

.pcg-official-id {
  align-self: flex-start;
}

.pcg-warn {
  margin-top: 12px;
  padding: 10px 13px;
  border-radius: 10px;
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.28);
  font-size: 13px;
  color: var(--pcg-text-muted);
}

.pcg-warn strong {
  color: var(--pcg-text);
}

.pcg-kv-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.pcg-kv-row {
  display: grid;
  grid-template-columns: 140px minmax(0, 1fr);
  gap: 12px;
  align-items: baseline;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--pcg-surface-sub);
  border: 1px solid var(--pcg-border);
}

.pcg-kv-k {
  font-size: 13px;
  font-weight: 700;
  color: var(--pcg-text);
}

.pcg-kv-v {
  font-size: 13px;
  color: var(--pcg-text-muted);
}

.pcg-kv-v a {
  color: var(--pcg-accent);
  font-weight: 600;
  text-decoration: none;
}

.pcg-kv-v a:hover {
  text-decoration: underline;
}

@media (max-width: 820px) {
  .pcg-type-grid,
  .pcg-official-grid,
  .pcg-method-grid {
    grid-template-columns: 1fr;
  }

  .pcg-kv-row {
    grid-template-columns: 1fr;
    gap: 6px;
  }
}
</style>
