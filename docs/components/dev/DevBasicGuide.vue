<template>
  <div class="db-wrap vp-raw">
    <div class="db-card">
      <div class="db-card-head">
        <div>
          <h3>贡献代码标准流程</h3>
          <p>所有新功能与修复均需基于个人 Fork 仓库开发，并向原项目的 <code>test</code> 分支提交 PR。</p>
        </div>
        <a href="/dev/env" class="db-next-btn">下一步：环境配置 →</a>
      </div>

      <div class="db-step-grid">
        <div v-for="(s, idx) in steps" :key="s.title" class="db-step-item">
          <span class="db-step-num">{{ idx + 1 }}</span>
          <div class="db-step-body">
            <strong>{{ s.title }}</strong>
            <span>{{ s.desc }}</span>
          </div>
        </div>
      </div>

      <div class="db-warn">
        <strong>提交前须知：</strong>
        <ul>
          <li>请先 <strong>Fork</strong> 到个人仓库再开发，不要直接向 <code>main</code> 分支提交代码。</li>
          <li>目标 PR 分支统一选择 <code>test</code>，并提前解决合并冲突。</li>
          <li>提交 PR 前请先在本地完成构建与运行验证，确保无异常。</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
const steps = [
  {title: 'Fork 仓库', desc: '将 wushuo894/ani-rss Fork 到你的 GitHub 账户'},
  {title: '克隆到本地', desc: 'Clone 自己的 Fork 仓库并拉取最新 test 分支'},
  {title: '创建特性分支', desc: '基于 test 切出独立的功能或修复分支'},
  {title: '本地开发测试', desc: '完成改动并在本地完整验证功能与构建'},
  {title: '提交 Pull Request', desc: '向原项目的 test 分支发起 PR 并解决冲突'},
  {title: 'CI 检查与合并', desc: '自动测试通过后由维护者审核并合并'},
]
</script>

<style scoped>
.db-wrap {
  --db-surface: rgba(255, 255, 255, 0.68);
  --db-surface-sub: rgba(15, 23, 42, 0.032);
  --db-border: rgba(15, 23, 42, 0.09);
  --db-text: #1c1c1e;
  --db-text-muted: #52525b;
  --db-accent: #e05a2b;
  --db-accent-soft: rgba(224, 90, 43, 0.1);
  --db-accent-border: rgba(224, 90, 43, 0.32);

  margin: 16px 0 24px;
  color: var(--db-text);
  font-size: 14px;
  line-height: 1.65;
}

.db-card {
  padding: 20px 22px;
  border-radius: 14px;
  background: var(--db-surface);
  border: 1px solid var(--db-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
}

.db-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.db-card-head h3 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: var(--db-text);
}

.db-card-head p {
  margin: 0;
  font-size: 13.5px;
  color: var(--db-text-muted);
}

.db-card-head code,
.db-warn code {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--db-accent-soft);
  color: var(--db-accent);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
}

.db-next-btn {
  padding: 6px 12px;
  border-radius: 9px;
  border: 1px solid var(--db-accent-border);
  background: var(--db-accent-soft);
  color: var(--db-accent);
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.db-step-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 14px;
}

.db-step-item {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  padding: 11px 13px;
  border-radius: 10px;
  background: var(--db-surface-sub);
  border: 1px solid var(--db-border);
}

.db-step-num {
  flex: none;
  width: 24px;
  height: 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: var(--db-accent-soft);
  border: 1px solid var(--db-accent-border);
  color: var(--db-accent);
  font-size: 12px;
  font-weight: 700;
  font-family: var(--vp-font-family-mono);
}

.db-step-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.db-step-body strong {
  font-size: 13.5px;
  color: var(--db-text);
}

.db-step-body span {
  font-size: 12.5px;
  color: var(--db-text-muted);
}

.db-warn {
  padding: 11px 14px;
  border-radius: 10px;
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.28);
  font-size: 13px;
  color: var(--db-text-muted);
}

.db-warn strong {
  color: var(--db-text);
}

.db-warn ul {
  margin: 6px 0 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

@media (max-width: 720px) {
  .db-step-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
html.dark .db-wrap {
  --db-surface: rgba(255, 255, 255, 0.055);
  --db-surface-sub: rgba(10, 12, 18, 0.36);
  --db-border: rgba(255, 255, 255, 0.09);
  --db-text: #f4f4f6;
  --db-text-muted: #a8a8b3;
  --db-accent: #ff7a45;
  --db-accent-soft: rgba(255, 122, 69, 0.16);
  --db-accent-border: rgba(255, 122, 69, 0.36);
}
</style>
