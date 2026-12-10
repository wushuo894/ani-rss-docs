<template>
  <div class="notif-status-wrap vp-raw">
    <div class="notif-status-grid">
      <div v-for="item in statuses" :key="item.name" class="notif-status-card">
        <div class="notif-status-head">
          <span class="notif-status-emoji" aria-hidden="true">{{ item.emoji }}</span>
          <span class="notif-status-name">{{ item.name }}</span>
          <span v-if="item.isDefault" class="notif-badge is-default">默认勾选</span>
          <span v-if="item.tag" class="notif-badge is-accent">{{ item.tag }}</span>
        </div>
        <p class="notif-status-desc">
          {{ item.desc }}
          <a v-if="item.link" :href="item.link.href" class="notif-inline-link">{{ item.link.label }}</a>
        </p>
      </div>
    </div>
    <p class="notif-status-footnote">
      新建通知默认勾选「开始下载」「缺集」「错误」；需要接收下载完成消息或触发文件移动 / OpenList 上传时，请手动勾选「下载完成」。
    </p>
  </div>
</template>

<script setup>
const statuses = [
  {
    emoji: '🎈',
    name: '开始下载',
    isDefault: true,
    desc: '订阅资源开始下载时触发通知。',
  },
  {
    emoji: '🎉',
    name: '下载完成',
    tag: '移动 / 上传',
    desc: '下载完成后触发通知，也是文件移动与 OpenList 上传的触发事件。',
  },
  {
    emoji: '⚠️',
    name: '缺集',
    isDefault: true,
    desc: '遗漏检测发现缺少集数时通知，需开启',
    link: { label: '遗漏检测', href: '/config/basic/rss#遗漏检测' },
  },
  {
    emoji: '❌',
    name: '错误',
    isDefault: true,
    desc: '订阅解析、下载或处理过程中发生错误时通知。',
  },
  {
    emoji: '🏁',
    name: '订阅完结',
    desc: '达到总集数并自动禁用订阅时通知，需开启',
    link: { label: '自动禁用订阅', href: '/config/basic/rss#自动禁用订阅' },
  },
  {
    emoji: '🐟',
    name: '摸鱼检测',
    desc: 'RSS 长时间未更新时通知，需同时开启全局和订阅自身的',
    link: { label: '摸鱼检测', href: '/config/basic/rss#procrastinating' },
  },
]
</script>

<style scoped>
.notif-status-wrap {
  margin: 1rem 0 1.25rem;
}

.notif-status-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

.notif-status-card {
  padding: 0.9rem 1rem;
  border-radius: 12px;
  border: 1px solid var(--ani-border);
  background: var(--ani-surface);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
  transition: border-color 0.16s ease, transform 0.16s ease;
}

.notif-status-card:hover {
  border-color: var(--ani-border-strong);
  transform: translateY(-1px);
}

.notif-status-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 0.4rem;
}

.notif-status-emoji {
  font-size: 1rem;
  line-height: 1;
}

.notif-status-name {
  font-size: 0.94rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.notif-badge {
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 7px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
  line-height: 1;
}

.notif-badge.is-default {
  color: #15803d;
  background: rgba(22, 163, 74, 0.12);
  border: 1px solid rgba(22, 163, 74, 0.24);
}

.notif-badge.is-accent {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border: 1px solid rgba(217, 78, 42, 0.24);
}

.notif-status-desc {
  margin: 0;
  font-size: 0.86rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.notif-inline-link {
  margin-left: 2px;
  color: var(--vp-c-brand-1);
  font-weight: 600;
  text-decoration: none;
}

.notif-inline-link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.notif-status-footnote {
  margin: 0.75rem 0 0;
  font-size: 0.85rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

@media (max-width: 640px) {
  .notif-status-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
html.dark .notif-status-card {
  background: rgba(255, 255, 255, 0.045);
  border-color: rgba(255, 255, 255, 0.1);
}

html.dark .notif-badge.is-default {
  color: #4ade80;
  background: rgba(74, 222, 128, 0.14);
  border-color: rgba(74, 222, 128, 0.28);
}
</style>
