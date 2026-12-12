<template>
  <div class="pl-wrap vp-raw">
    <!-- 打开视频列表 -->
    <div class="pl-card">
      <div class="pl-head">
        <v-icon icon="mdi-playlist-play" size="20" class="pl-icon" />
        <h3>打开视频列表</h3>
      </div>
      <div class="pl-kv-list">
        <div class="pl-kv-row">
          <span class="pl-kv-k">入口方式</span>
          <span class="pl-kv-v">在订阅封面菜单点击「视频列表」，或在 <a href="/config/basic/page#cover-click">点击封面设置</a> 中设为默认打开视频列表。</span>
        </div>
        <div class="pl-kv-row">
          <span class="pl-kv-k">文件读取</span>
          <span class="pl-kv-v">读取该订阅下载目录中的本地视频（自动过滤小于 <code>20 MiB</code> 的文件）；若列表为空请核对 Docker 路径映射与访问权限。</span>
        </div>
      </div>
    </div>

    <!-- 内置 vs 外部播放器 -->
    <div class="pl-grid">
      <div class="pl-card">
        <div class="pl-head">
          <v-icon icon="mdi-play-circle-outline" size="20" class="pl-icon" />
          <h3>内置 Movi 播放器</h3>
        </div>
        <p class="pl-desc">
          点击视频条目直接调用内置 Movi 播放器，通过 <strong>WASM</strong> 在浏览器内解码播放，无需额外安装软件。
        </p>
        <div class="pl-note">
          实际流畅度取决于视频编码、客户端设备性能与网络带宽，列表可见并不代表所有设备都能流畅硬/软解。
        </div>
      </div>

      <div class="pl-card">
        <div class="pl-head">
          <v-icon icon="mdi-open-in-app" size="20" class="pl-icon" />
          <h3>外部播放器</h3>
        </div>
        <p class="pl-desc">
          通过播放器右下角「更多」菜单拉起本机播放器（需已安装对应应用、允许浏览器唤起协议且可访问 ANI-RSS 地址）。
        </p>
        <div class="pl-players">
          <span v-for="p in players" :key="p" class="pl-player-chip">{{ p }}</span>
        </div>
        <div class="pl-foot-link">
          VLC / MPV 协议注册方式见 <a href="/faq#player">播放器常见问题 →</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const players = ['PotPlayer', 'VLC', 'IINA', 'MPV', 'Infuse', '弹弹Play', 'AnimacX', 'SenPlayer']
</script>

<style scoped>
.pl-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
  margin: 1rem 0 1.5rem;
}

.pl-card {
  padding: var(--ani-doc-card-padding, 20px 22px);
  border-radius: var(--ani-doc-card-radius, 14px);
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.pl-head {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.7rem;
}

.pl-head h3 {
  margin: 0;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.pl-icon {
  color: var(--vp-c-brand-1);
}

.pl-kv-list {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  overflow: hidden;
}

.pl-kv-row {
  display: grid;
  grid-template-columns: 92px minmax(0, 1fr);
  gap: 0.65rem;
  padding: 0.58rem 0.82rem;
  font-size: 0.84rem;
  line-height: 1.55;
  border-bottom: 1px solid var(--ani-border);
}

.pl-kv-row:last-child {
  border-bottom: none;
}

.pl-kv-k {
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.pl-kv-v {
  color: var(--vp-c-text-2);
}

.pl-kv-v a,
.pl-foot-link a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 600;
}

.pl-kv-v a:hover,
.pl-foot-link a:hover {
  text-decoration: underline;
}

.pl-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem;
}

.pl-desc {
  margin: 0 0 0.75rem;
  font-size: 0.84rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.pl-note {
  padding: 0.62rem 0.8rem;
  border-radius: 9px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  font-size: 0.8rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.pl-players {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 0.75rem;
}

.pl-player-chip {
  padding: 0.24rem 0.62rem;
  border-radius: 8px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface-muted);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.pl-foot-link {
  font-size: 0.81rem;
  color: var(--vp-c-text-2);
}

.pl-wrap code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.82em;
  padding: 0.1rem 0.34rem;
  border-radius: 5px;
  background: var(--ani-inline-code-bg);
  color: var(--vp-c-text-1);
}

@media (max-width: 720px) {
  .pl-grid {
    grid-template-columns: 1fr;
  }

  .pl-kv-row {
    grid-template-columns: 1fr;
    gap: 0.2rem;
  }
}
</style>

<style>
.pl-wrap {
  --ani-border: rgba(15, 23, 42, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.68);
  --ani-surface-muted: rgba(15, 23, 42, 0.032);
  --ani-inline-code-bg: rgba(15, 23, 42, 0.065);
}

html.dark .pl-wrap {
  --ani-border: rgba(255, 255, 255, 0.09);
  --ani-surface: rgba(255, 255, 255, 0.055);
  --ani-surface-muted: rgba(10, 12, 18, 0.36);
  --ani-inline-code-bg: rgba(255, 255, 255, 0.08);
}
</style>
