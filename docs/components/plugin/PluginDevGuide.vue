<template>
  <div class="pdg-wrap vp-raw">
    <!-- 快捷导航 -->
    <div class="pdg-nav">
      <a href="#env-setup" class="pdg-nav-pill">1. 编译环境</a>
      <a href="#manifest" class="pdg-nav-pill">2. plugin.json 生成器</a>
      <a href="#plugin-types" class="pdg-nav-pill">3. 三类插件开发</a>
      <a href="#publish" class="pdg-nav-pill">4. 发布与提交</a>
    </div>

    <!-- 1. 本地编译环境 -->
    <div id="env-setup" class="pdg-card">
      <div class="pdg-card-head">
        <div class="pdg-head-copy">
          <h3>1. 本地环境与编译准备</h3>
          <p>要求 <strong>JDK 25+</strong>、<strong>Maven</strong> 与 <code>ani-rss &gt;= 4.0.0</code>；插件编译依赖主程序产出的 <code>lib</code> 类库包。</p>
        </div>
      </div>

      <div class="pdg-code-block">
        <div class="pdg-code-head">
          <div class="pdg-mini-tabs">
            <button
              type="button"
              class="pdg-mini-tab"
              :class="{ 'is-active': envTab === 'cmd' }"
              @click="envTab = 'cmd'"
            >
              本地编译命令
            </button>
            <button
              type="button"
              class="pdg-mini-tab"
              :class="{ 'is-active': envTab === 'pom' }"
              @click="envTab = 'pom'"
            >
              pom.xml 核心依赖
            </button>
          </div>
          <button
            type="button"
            class="pdg-copy-btn"
            :class="{ 'is-copied': copiedKey === `env-${envTab}` }"
            @click="copyText(envTab === 'cmd' ? mvnScript : pomSnippet, `env-${envTab}`)"
          >
            {{ copiedKey === `env-${envTab}` ? '已复制' : '复制' }}
          </button>
        </div>
        <pre v-show="envTab === 'cmd'" class="pdg-code"><code>{{ mvnScript }}</code></pre>
        <pre v-show="envTab === 'pom'" class="pdg-code"><code>{{ pomSnippet }}</code></pre>
      </div>

      <div class="pdg-link-bar">
        <a href="https://github.com/wushuo894/ani-rss-plugins" target="_blank" rel="noopener noreferrer" class="pdg-link-btn">官方插件示例仓库 ↗</a>
        <a href="/config/plugin" class="pdg-link-btn">用户插件设置指南 →</a>
      </div>
    </div>

    <!-- 2. 交互式 plugin.json 生成器（上下全宽布局，避免窄栏截断） -->
    <div id="manifest" class="pdg-card">
      <div class="pdg-card-head">
        <div class="pdg-head-copy">
          <h3>2. <code>plugin.json</code> 清单生成器</h3>
          <p>放置于插件 JAR 根目录（<code>src/main/resources/plugin.json</code>），用于声明类型、更新源、最低版本与动态表单。</p>
        </div>
      </div>

      <div class="pdg-form">
        <div class="pdg-field">
          <span class="pdg-field-label">插件类型 <code>type</code></span>
          <div class="pdg-type-pills">
            <button
              v-for="t in typeChoices"
              :key="t.value"
              type="button"
              class="pdg-pill-btn"
              :class="{ 'is-active': form.type === t.value }"
              @click="form.type = t.value"
            >
              <span>{{ t.label }}</span>
              <code class="pdg-pill-code">{{ t.value }}</code>
            </button>
          </div>
        </div>

        <div class="pdg-form-row">
          <label class="pdg-field">
            <span class="pdg-field-label">名称 <code>name</code></span>
            <input v-model="form.name" type="text" spellcheck="false" placeholder="如：Gopeed" />
          </label>
          <label class="pdg-field">
            <span class="pdg-field-label">插件版本 <code>version</code></span>
            <input v-model="form.version" type="text" spellcheck="false" placeholder="1.0.0" />
          </label>
        </div>

        <label class="pdg-field">
          <span class="pdg-field-label">简介 <code>description</code></span>
          <input v-model="form.description" type="text" placeholder="插件功能简述" />
        </label>

        <div class="pdg-form-row">
          <label class="pdg-field">
            <span class="pdg-field-label">仓库所有者 <code>owner</code></span>
            <input v-model="form.owner" type="text" spellcheck="false" placeholder="your-github-name" />
          </label>
          <label class="pdg-field">
            <span class="pdg-field-label">仓库名 <code>repo</code></span>
            <input v-model="form.repo" type="text" spellcheck="false" placeholder="ani-rss-plugin-demo" />
          </label>
        </div>

        <div class="pdg-form-row">
          <label class="pdg-field">
            <span class="pdg-field-label">产物文件名 <code>filename</code></span>
            <input v-model="form.filename" type="text" spellcheck="false" placeholder="ani-rss-plugin-demo.jar" />
          </label>
          <label class="pdg-field">
            <span class="pdg-field-label">最低版本 <code>minVersion</code></span>
            <input v-model="form.minVersion" type="text" spellcheck="false" placeholder="4.0.0" />
          </label>
        </div>

        <!-- 通知类型专属：动态表单字段快捷编辑器 -->
        <div v-show="form.type === 'notification'" class="pdg-fields-editor">
          <div class="pdg-fields-head">
            <span>动态表单项 <code>params.fields</code></span>
            <button type="button" class="pdg-copy-btn" @click="addNotifyField">+ 添加字段</button>
          </div>
          <div v-for="(item, idx) in notifyFields" :key="idx" class="pdg-field-item-row">
            <input v-model="item.key" type="text" spellcheck="false" placeholder="key" />
            <input v-model="item.label" type="text" placeholder="显示标签" />
            <select v-model="item.type">
              <option value="text">text</option>
              <option value="password">password</option>
              <option value="textarea">textarea</option>
              <option value="number">number</option>
              <option value="switch">switch</option>
              <option value="select">select</option>
            </select>
            <label class="pdg-req-check">
              <input v-model="item.required" type="checkbox" />
              <span>必填</span>
            </label>
            <button
              type="button"
              class="pdg-del-btn"
              :disabled="notifyFields.length <= 1"
              title="删除字段"
              @click="removeNotifyField(idx)"
            >
              ×
            </button>
          </div>
        </div>
      </div>

      <div class="pdg-code-block pdg-mt">
        <div class="pdg-code-head">
          <span>plugin.json 实时预览</span>
          <div class="pdg-preview-actions">
            <button
              type="button"
              class="pdg-copy-btn"
              :class="{ 'is-copied': copiedKey === 'manifest' }"
              @click="copyText(manifestJson, 'manifest')"
            >
              {{ copiedKey === 'manifest' ? '已复制' : '复制 JSON' }}
            </button>
            <button type="button" class="pdg-copy-btn" @click="downloadManifest">下载</button>
          </div>
        </div>
        <pre class="pdg-code pdg-preview-code"><code>{{ manifestJson }}</code></pre>
      </div>
    </div>

    <!-- 3. 三类插件开发指南（Tab 切换 + v-show 兼容 SSR） -->
    <div id="plugin-types" class="pdg-card">
      <span id="download-plugin" class="pdg-anchor" aria-hidden="true" />
      <span id="notification-plugin" class="pdg-anchor" aria-hidden="true" />
      <span id="webui-plugin" class="pdg-anchor" aria-hidden="true" />

      <div class="pdg-card-head">
        <div class="pdg-head-copy">
          <h3>3. 三类插件开发指南</h3>
          <p>切换下方标签查看下载器、通知与 WebUI 插件的实现规范与接口要点。</p>
        </div>
      </div>

      <div class="pdg-tabs" role="tablist">
        <button
          v-for="tab in devTabs"
          :key="tab.key"
          type="button"
          role="tab"
          class="pdg-tab"
          :class="{ 'is-active': activeTab === tab.key }"
          :aria-selected="activeTab === tab.key"
          @click="activeTab = tab.key"
        >
          <span>{{ tab.label }}</span>
          <code class="pdg-tab-code">{{ tab.type }}</code>
        </button>
      </div>

      <!-- 下载器插件 -->
      <div v-show="activeTab === 'download'" class="pdg-panel">
        <ol class="pdg-steps">
          <li>在子模块 <code>pom.xml</code> 中引入 <code>ani.rss:ani-rss-application</code>（<code>classifier=lib</code>，<code>scope=provided</code>），JDK 25 下需在 <code>maven-compiler-plugin</code> 的 <code>annotationProcessorPaths</code> 中声明 Lombok。</li>
          <li>在 <code>ani.rss.download</code> 包下新建实现类，实现 <code>BaseDownload</code> 接口并标注 <code>@Component</code>（类简单名即为 WebUI 显示的下载器名称）。</li>
          <li>在 <code>plugin.json</code> 中设置 <code>"type": "download"</code>，打包后放入 <code>config/plugins/</code> 并重启即可在「设置 → 下载」选用。</li>
        </ol>

        <div class="pdg-code-block">
          <div class="pdg-code-head">
            <span>下载器插件类结构示例</span>
            <button type="button" class="pdg-copy-btn" :class="{ 'is-copied': copiedKey === 'dl-code' }" @click="copyText(downloadDemoCode, 'dl-code')">
              {{ copiedKey === 'dl-code' ? '已复制' : '复制代码' }}
            </button>
          </div>
          <pre class="pdg-code"><code>{{ downloadDemoCode }}</code></pre>
        </div>

        <div class="pdg-note">
          完整参考实现：<a href="https://github.com/wushuo894/ani-rss-plugins/tree/main/ani-rss-plugin-gopeed" target="_blank" rel="noopener noreferrer">ani-rss-plugin-gopeed ↗</a>
        </div>
      </div>

      <!-- 通知插件 -->
      <div v-show="activeTab === 'notification'" class="pdg-panel">
        <ol class="pdg-steps">
          <li>在 <code>ani.rss.notification</code> 包下新建实现类，实现 <code>BaseNotification</code> 接口并标注 <code>@Component</code>。</li>
          <li>在 <code>send(...)</code> 与 <code>test(...)</code> 中通过 <code>notificationConfig.getPluginParams()</code> 读取表单参数。</li>
          <li>在 <code>plugin.json</code> 中设置 <code>"type": "notification"</code> 并声明 <code>params.fields</code>，主程序自动渲染表单，<strong>无需编写前端代码</strong>。</li>
        </ol>

        <div class="pdg-code-block">
          <div class="pdg-code-head">
            <span>通知插件类结构示例</span>
            <button type="button" class="pdg-copy-btn" :class="{ 'is-copied': copiedKey === 'notify-code' }" @click="copyText(notifyDemoCode, 'notify-code')">
              {{ copiedKey === 'notify-code' ? '已复制' : '复制代码' }}
            </button>
          </div>
          <pre class="pdg-code"><code>{{ notifyDemoCode }}</code></pre>
        </div>

        <div class="pdg-kv-list is-compact">
          <div class="pdg-kv-head">
            <span>params.fields 属性</span>
            <span>说明</span>
          </div>
          <div v-for="row in fieldSpecs" :key="row.key" class="pdg-kv-row">
            <div class="pdg-kv-key">
              <code>{{ row.key }}</code>
            </div>
            <span class="pdg-kv-desc">{{ row.desc }}</span>
          </div>
        </div>

        <div class="pdg-note">
          完整参考实现：<a href="https://github.com/wushuo894/ani-rss-plugins/tree/main/ani-rss-plugin-feishu" target="_blank" rel="noopener noreferrer">ani-rss-plugin-feishu ↗</a>、
          <a href="https://github.com/wushuo894/ani-rss-plugins/tree/main/ani-rss-plugin-plex" target="_blank" rel="noopener noreferrer">ani-rss-plugin-plex ↗</a>
        </div>
      </div>

      <!-- WebUI 插件 -->
      <div v-show="activeTab === 'webui'" class="pdg-panel">
        <ol class="pdg-steps">
          <li>将构建好的前端静态资源（<code>index.html</code>、<code>assets/</code> 等）打包到 JAR 内的 <code>META-INF/resources/</code> 目录。</li>
          <li>使用 Maven 打包时，务必对静态资源目录配置 <code>&lt;filtering&gt;false&lt;/filtering&gt;</code>，仅对根目录 <code>plugin.json</code> 开启过滤，避免破坏图片、字体或 JS。</li>
          <li>后端不提供 SPA <code>index.html</code> 回退，请使用 <strong>Hash 路由</strong>（如 <code>/#/settings</code>），并设置 <code>base: './'</code> 兼容反向代理子路径。</li>
          <li>同一时间仅允许生效一个 WebUI 插件，安装或上传新的 WebUI 插件时会自动移除旧插件。</li>
        </ol>

        <div class="pdg-code-block">
          <div class="pdg-code-head">
            <span>vite.config.js 本地开发代理示例</span>
            <button type="button" class="pdg-copy-btn" :class="{ 'is-copied': copiedKey === 'vite' }" @click="copyText(viteConfigCode, 'vite')">
              {{ copiedKey === 'vite' ? '已复制' : '复制代码' }}
            </button>
          </div>
          <pre class="pdg-code"><code>{{ viteConfigCode }}</code></pre>
        </div>

        <div class="pdg-kv-list is-api">
          <div class="pdg-kv-head">
            <span>常用接口</span>
            <span>说明（请求头携带 <code>Authorization: &lt;Token&gt;</code>，不加 Bearer）</span>
          </div>
          <div v-for="api in webuiApis" :key="api.desc" class="pdg-kv-row">
            <div class="pdg-kv-key">
              <code v-for="ep in api.endpoints" :key="ep">{{ ep }}</code>
            </div>
            <span class="pdg-kv-desc">{{ api.desc }}</span>
          </div>
        </div>

        <div class="pdg-note">
          需要完整接口与字段定义时，可设置环境变量 <code>SWAGGER_ENABLED=true</code> 后访问 <code>/swagger-ui/index.html</code>。
        </div>
      </div>
    </div>

    <!-- 4. 发布与提交插件源（2x2 网格，在标准文档宽度下舒展不拥挤） -->
    <div id="publish" class="pdg-card">
      <div class="pdg-card-head">
        <div class="pdg-head-copy">
          <h3>4. 发布与提交至官方插件源</h3>
          <p>合并进 <code>ani-rss-plugins-sources</code> 后，所有用户均可直接在「设置 → 插件」搜索安装与一键更新。</p>
        </div>
        <a href="https://github.com/wushuo894/ani-rss-plugins-sources" target="_blank" rel="noopener noreferrer" class="pdg-link-btn">插件源仓库 ↗</a>
      </div>

      <div class="pdg-step-grid">
        <div v-for="(s, idx) in publishSteps" :key="s.title" class="pdg-step-item">
          <span class="pdg-num">{{ idx + 1 }}</span>
          <div class="pdg-step-body">
            <strong>{{ s.title }}</strong>
            <span v-html="s.desc" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {computed, onBeforeUnmount, onMounted, reactive, ref} from 'vue'

const copiedKey = ref('')
const envTab = ref('cmd')
const activeTab = ref('download')

const typeChoices = [
  {value: 'download', label: '下载器'},
  {value: 'notification', label: '通知'},
  {value: 'webui', label: 'WebUI'}
]

const devTabs = [
  {key: 'download', label: '下载器插件', type: 'download'},
  {key: 'notification', label: '通知插件', type: 'notification'},
  {key: 'webui', label: 'WebUI 插件', type: 'webui'}
]

const form = reactive({
  type: 'download',
  name: 'MyPlugin',
  description: '示例外部插件',
  owner: 'your-github-name',
  repo: 'ani-rss-plugin-demo',
  version: '1.0.0',
  filename: 'ani-rss-plugin-demo.jar',
  minVersion: '4.0.0'
})

const notifyFields = ref([
  {key: 'webhook', label: 'Webhook 地址', type: 'text', required: true},
  {key: 'secret', label: '签名密钥', type: 'password', required: false}
])

const addNotifyField = () => {
  notifyFields.value.push({key: '', label: '', type: 'text', required: false})
}

const removeNotifyField = (idx) => {
  if (notifyFields.value.length <= 1) return
  notifyFields.value.splice(idx, 1)
}

const manifestJson = computed(() => {
  const obj = {
    name: form.name.trim() || 'MyPlugin',
    description: form.description.trim() || '示例外部插件',
    owner: form.owner.trim() || 'your-github-name',
    repo: form.repo.trim() || 'ani-rss-plugin-demo',
    version: form.version.trim() || '1.0.0',
    filename: form.filename.trim() || 'ani-rss-plugin-demo.jar',
    minVersion: form.minVersion.trim() || '4.0.0',
    type: form.type
  }
  if (form.type === 'notification') {
    obj.params = {
      fields: notifyFields.value
        .filter(f => f.key.trim() || f.label.trim())
        .map(f => {
          const entry = {
            key: f.key.trim() || 'param',
            label: f.label.trim() || f.key.trim() || '参数',
            type: f.type || 'text'
          }
          if (f.required) entry.required = true
          return entry
        })
    }
  }
  return JSON.stringify(obj, null, 2)
})

const mvnScript = `# 1. 在 ani-rss 主工程根目录安装 lib 依赖（可跳过前端构建与测试）
mvn install -DskipTests -Dskip.installnodeandpnpm=true -Dskip.pnpm=true

# 2. 在插件工程目录编译打包，产物统一输出至 dist/<artifactId>.jar
mvn clean package`

const pomSnippet = `<dependency>
    <groupId>ani.rss</groupId>
    <artifactId>ani-rss-application</artifactId>
    <version>4.0.0</version>
    <classifier>lib</classifier>
    <scope>provided</scope>
</dependency>`

const downloadDemoCode = `package ani.rss.download;

import ani.rss.entity.Config;
import org.springframework.stereotype.Component;

@Component
public class MyDownloader implements BaseDownload {
    @Override
    public Boolean login(Boolean test, Config config) {
        // 校验连通性与鉴权
        return true;
    }
    // 按需实现 getTorrents / download / delete 等方法
}`

const notifyDemoCode = `package ani.rss.notification;

import ani.rss.entity.Ani;
import ani.rss.entity.NotificationConfig;
import ani.rss.enums.NotificationStatusEnum;
import cn.hutool.core.map.MapUtil;
import org.springframework.stereotype.Component;

@Component
public class MyNotification implements BaseNotification {
    @Override
    public Boolean send(NotificationConfig cfg, Ani ani, String text, NotificationStatusEnum status) {
        String webhook = MapUtil.getStr(cfg.getPluginParams(), "webhook", "");
        String msg = replaceNotificationTemplate(ani, cfg, text, status);
        // 发起推送请求并返回是否成功
        return true;
    }
}`

const viteConfigCode = `import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  server: {
    port: 37789,
    proxy: {
      '/api': { target: 'http://127.0.0.1:7789', changeOrigin: true }
    }
  }
})`

const fieldSpecs = [
  {key: 'key', desc: '参数键名，对应 notificationConfig.getPluginParams() 中的 key'},
  {key: 'label', desc: '表单显示标签（缺省时回退显示 key）'},
  {key: 'type', desc: '控件类型：text / password / textarea / number / switch / select（默认 text）'},
  {key: 'required', desc: '是否必填（布尔值）'},
  {key: 'default', desc: '默认值，新增配置或切换插件时自动填充'},
  {key: 'placeholder', desc: '输入框占位提示文本'},
  {key: 'desc', desc: '字段下方辅助说明文案'},
  {key: 'min / max', desc: 'number 类型的最小值与最大值'},
  {key: 'options', desc: 'select 类型的选项数组，支持字符串或 { label, value } 对象'}
]

const webuiApis = [
  {endpoints: ['GET /api/ping'], desc: '服务连通性检查（无需鉴权）'},
  {endpoints: ['POST /api/listAni'], desc: '获取订阅列表与周番数据'},
  {endpoints: ['POST /api/config', 'POST /api/setConfig'], desc: '读取与保存全局配置（先读后改，避免丢失未知字段）'},
  {endpoints: ['POST /api/plugins'], desc: '获取插件源与本地已安装插件状态（refresh=true 强制刷新）'},
  {endpoints: ['POST /api/plugins/install', 'POST /api/plugins/updateAll'], desc: '安装/更新单个插件，或一键更新全部有新版本的插件'},
  {endpoints: ['POST /api/plugins/upload', 'POST /api/plugins/delete'], desc: '上传本地 .jar 插件，或卸载已安装插件'},
  {endpoints: ['POST /api/downloadTools', 'POST /api/notificationPlugins'], desc: '查询已加载的下载器与通知插件元信息（含 params.fields）'}
]

const publishSteps = [
  {title: '发布 GitHub Release', desc: '上传与 <code>plugin.json</code> 中 <code>filename</code> 完全同名的 <code>.jar</code> 附件'},
  {title: '编辑 plugins.json', desc: 'Fork <code>ani-rss-plugins-sources</code> 并在 <code>plugins</code> 数组中新增条目'},
  {title: '本地校验索引', desc: '运行 <code>node scripts/validate.mjs</code> 确认必填字段与版本号合法'},
  {title: '提交 Pull Request', desc: '等待 GitHub Actions 自动校验通过并合并后，所有用户即可在线安装'}
]

// 支持带 hash 直达对应插件类型 Tab（如 /dev/plugin#webui-plugin）
const syncTabFromHash = () => {
  if (typeof window === 'undefined') return
  const hash = window.location.hash.replace('#', '')
  if (hash === 'download-plugin') activeTab.value = 'download'
  else if (hash === 'notification-plugin') activeTab.value = 'notification'
  else if (hash === 'webui-plugin') activeTab.value = 'webui'
}

onMounted(() => {
  syncTabFromHash()
  window.addEventListener('hashchange', syncTabFromHash)
})

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', syncTabFromHash)
})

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

const downloadManifest = () => {
  const blob = new Blob([manifestJson.value + '\n'], {type: 'application/json;charset=utf-8'})
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'plugin.json'
  document.body.appendChild(a)
  a.click()
  URL.revokeObjectURL(url)
  document.body.removeChild(a)
}
</script>

<style scoped>
.pdg-wrap {
  --pdg-surface: var(--ani-doc-surface);
  --pdg-surface-sub: var(--ani-doc-surface-sub);
  --pdg-border: var(--ani-doc-border);
  --pdg-text: var(--ani-doc-text);
  --pdg-text-muted: var(--ani-doc-text-muted);
  --pdg-accent: var(--ani-doc-accent);
  --pdg-accent-soft: var(--ani-doc-accent-soft);
  --pdg-accent-border: var(--ani-doc-accent-border);

  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 16px 0 24px;
  color: var(--pdg-text);
  font-size: 14px;
  line-height: 1.65;
}

.pdg-nav {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.pdg-nav-pill {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--pdg-border);
  background: var(--pdg-surface);
  color: var(--pdg-text);
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  transition: border-color 0.16s ease, color 0.16s ease;
}

.pdg-nav-pill:hover {
  border-color: var(--pdg-accent-border);
  color: var(--pdg-accent);
}

.pdg-card {
  position: relative;
  padding: var(--ani-doc-card-padding, 20px 22px);
  border-radius: var(--ani-doc-card-radius, 14px);
  background: var(--pdg-surface);
  border: 1px solid var(--pdg-border);
  backdrop-filter: blur(14px) saturate(145%);
  -webkit-backdrop-filter: blur(14px) saturate(145%);
  scroll-margin-top: 84px;
}

.pdg-anchor {
  position: absolute;
  top: -84px;
  left: 0;
  width: 0;
  height: 0;
}

.pdg-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.pdg-head-copy {
  flex: 1;
  min-width: 0;
}

.pdg-card-head h3 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 700;
  color: var(--pdg-text);
}

.pdg-card-head p {
  margin: 0;
  font-size: 13.5px;
  color: var(--pdg-text-muted);
}

.pdg-link-bar {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 12px;
}

.pdg-preview-actions {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.pdg-link-btn,
.pdg-copy-btn {
  display: inline-flex;
  align-items: center;
  padding: 5px 11px;
  border-radius: 8px;
  border: 1px solid var(--pdg-accent-border);
  background: var(--pdg-accent-soft);
  color: var(--pdg-accent);
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  white-space: nowrap;
  transition: opacity 0.16s ease;
}

.pdg-link-btn:hover,
.pdg-copy-btn:hover {
  opacity: 0.88;
}

.pdg-copy-btn.is-copied {
  color: #10b981;
  border-color: rgba(16, 185, 129, 0.35);
  background: rgba(16, 185, 129, 0.12);
}

.pdg-wrap code {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--pdg-accent-soft);
  color: var(--pdg-accent);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
  white-space: nowrap;
}

.pdg-code-block {
  display: flex;
  flex-direction: column;
  border-radius: 11px;
  border: 1px solid var(--pdg-border);
  background: var(--pdg-surface-sub);
  overflow: hidden;
}

.pdg-mt {
  margin-top: 14px;
}

.pdg-code-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--pdg-border);
  font-size: 12px;
  font-weight: 600;
  color: var(--pdg-text-muted);
}

.pdg-mini-tabs {
  display: flex;
  gap: 4px;
}

.pdg-mini-tab {
  padding: 3px 9px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--pdg-text-muted);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.pdg-mini-tab.is-active {
  border-color: var(--pdg-accent-border);
  background: var(--pdg-accent-soft);
  color: var(--pdg-accent);
}

.pdg-code {
  margin: 0;
  padding: 12px 14px;
  overflow-x: auto;
  font-size: 12.5px;
  line-height: 1.55;
  background: transparent;
}

.pdg-code code {
  padding: 0;
  background: transparent;
  color: var(--pdg-text);
  white-space: pre;
}

.pdg-preview-code {
  max-height: 360px;
  overflow-y: auto;
}

.pdg-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pdg-form-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  align-items: end;
}

.pdg-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.pdg-field-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--pdg-text);
  white-space: nowrap;
}

.pdg-field input,
.pdg-field-item-row input,
.pdg-field-item-row select {
  width: 100%;
  height: 34px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid var(--pdg-border);
  background: var(--pdg-surface-sub);
  color: var(--pdg-text);
  font-size: 13px;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.16s ease;
}

.pdg-field input:focus,
.pdg-field-item-row input:focus,
.pdg-field-item-row select:focus {
  border-color: var(--pdg-accent);
}

.pdg-type-pills {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.pdg-pill-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 10px;
  border-radius: 9px;
  border: 1px solid var(--pdg-border);
  background: var(--pdg-surface-sub);
  color: var(--pdg-text-muted);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.16s ease, background-color 0.16s ease, color 0.16s ease;
}

.pdg-pill-btn.is-active {
  border-color: var(--pdg-accent-border);
  background: var(--pdg-accent-soft);
  color: var(--pdg-accent);
}

.pdg-pill-code {
  font-size: 11px !important;
}

.pdg-fields-editor {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid var(--pdg-border);
  background: var(--pdg-surface-sub);
}

.pdg-fields-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--pdg-text);
}

.pdg-field-item-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr) 100px auto 28px;
  gap: 8px;
  align-items: center;
}

.pdg-req-check {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--pdg-text-muted);
  white-space: nowrap;
  cursor: pointer;
}

.pdg-req-check input {
  width: auto;
  height: auto;
}

.pdg-del-btn {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid var(--pdg-border);
  background: transparent;
  color: var(--pdg-text-muted);
  font-size: 15px;
  line-height: 1;
  cursor: pointer;
}

.pdg-del-btn:hover:not(:disabled) {
  color: #ef4444;
  border-color: rgba(239, 68, 68, 0.35);
}

.pdg-del-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.pdg-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.pdg-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 13px;
  border-radius: 10px;
  border: 1px solid var(--pdg-border);
  background: var(--pdg-surface-sub);
  color: var(--pdg-text-muted);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.pdg-tab.is-active {
  border-color: var(--pdg-accent-border);
  background: var(--pdg-accent-soft);
  color: var(--pdg-accent);
}

.pdg-tab-code {
  font-size: 11px !important;
}

.pdg-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pdg-steps {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 7px;
  font-size: 13.5px;
  color: var(--pdg-text-muted);
}

.pdg-steps strong {
  color: var(--pdg-text);
}

.pdg-kv-list {
  display: flex;
  flex-direction: column;
  border-radius: 11px;
  border: 1px solid var(--pdg-border);
  background: var(--pdg-surface-sub);
  overflow: hidden;
}

.pdg-kv-head,
.pdg-kv-row {
  display: grid;
  gap: 12px;
  align-items: start;
  padding: 9px 12px;
  font-size: 13px;
}

.pdg-kv-list.is-compact .pdg-kv-head,
.pdg-kv-list.is-compact .pdg-kv-row {
  grid-template-columns: 116px minmax(0, 1fr);
}

.pdg-kv-list.is-api .pdg-kv-head,
.pdg-kv-list.is-api .pdg-kv-row {
  grid-template-columns: 215px minmax(0, 1fr);
}

.pdg-kv-head {
  font-size: 12px;
  font-weight: 700;
  color: var(--pdg-text-muted);
  border-bottom: 1px solid var(--pdg-border);
}

.pdg-kv-row + .pdg-kv-row {
  border-top: 1px solid var(--pdg-border);
}

.pdg-kv-key {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  align-items: center;
  min-width: 0;
}

.pdg-kv-desc {
  color: var(--pdg-text-muted);
  min-width: 0;
}

.pdg-note {
  padding: 10px 13px;
  border-radius: 10px;
  background: rgba(59, 130, 246, 0.08);
  border: 1px solid rgba(59, 130, 246, 0.22);
  font-size: 13px;
  color: var(--pdg-text-muted);
}

.pdg-note a {
  color: var(--pdg-accent);
  font-weight: 600;
  text-decoration: none;
}

.pdg-note a:hover {
  text-decoration: underline;
}

/* 2x2 步骤网格，避免 4 列在标准文档宽度下挤压成单字折行 */
.pdg-step-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.pdg-step-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 13px 14px;
  border-radius: 11px;
  background: var(--pdg-surface-sub);
  border: 1px solid var(--pdg-border);
}

.pdg-num {
  width: 22px;
  height: 22px;
  border-radius: 999px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  background: var(--pdg-accent-soft);
  color: var(--pdg-accent);
}

.pdg-step-body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.pdg-step-body strong {
  font-size: 13.5px;
  color: var(--pdg-text);
}

.pdg-step-body span {
  font-size: 12.5px;
  color: var(--pdg-text-muted);
  overflow-wrap: anywhere;
}

@media (max-width: 680px) {
  .pdg-type-pills,
  .pdg-form-row,
  .pdg-step-grid,
  .pdg-kv-list.is-compact .pdg-kv-head,
  .pdg-kv-list.is-compact .pdg-kv-row,
  .pdg-kv-list.is-api .pdg-kv-head,
  .pdg-kv-list.is-api .pdg-kv-row {
    grid-template-columns: 1fr;
    gap: 6px;
  }

  .pdg-field-item-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
