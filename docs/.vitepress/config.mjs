import {defineConfig} from 'vitepress'
import compression from 'vite-plugin-compression'

const SITE_URL = 'https://docs.wushuo.top'

// https://vitepress.dev/reference/site-config
export default defineConfig({
    lang: "zh-CN",
    title: "ANI-RSS",
    titleTemplate: ":title - ANI-RSS 基于RSS自动追番、订阅、下载、刮削、洗版",
    description: "ANI-RSS 基于RSS自动追番、订阅、下载、刮削、洗版",
    cleanUrls: true,
    themeConfig: {
        // https://vitepress.dev/reference/default-theme-config
        logo: {
            src: '/icon.svg',
            alt: 'logo',
        },
        nav: [
            {text: '首页', link: '/'},
            {text: '快速开始', link: '/start'},
            {
                text: '部署',
                items: [
                    // 桌面端通过独立的发行页提供安装包。
                    {text: '桌面端', link: '/deploy/desktop'},
                    {text: 'Docker 部署', link: '/deploy/docker'},
                    {text: 'Linux 部署', link: '/deploy/linux'},
                    {text: '参数与环境变量', link: '/args-and-env'},
                ]
            },
            {
                text: '使用指南',
                items: [
                    {text: '添加订阅', link: '/add-rss'},
                    {text: '批量添加订阅', link: '/batch-add'},
                    {text: '自定义集数规则', link: '/custom-episode'},
                    {text: 'Chrome 订阅助手', link: '/chrome-extension'},
                    {text: '合集下载', link: '/collection'},
                    {text: '视频播放', link: '/play'},
                    {text: 'MCP 工具', link: '/mcp'},
                ]
            },
            {
                text: '配置说明',
                items: [
                    {text: '下载设置', link: '/config/download/'},
                    {text: '基本设置', link: '/config/basic/page'},
                    {text: '代理设置', link: '/config/proxy'},
                    {text: '安全设置', link: '/config/security'},
                    {text: '通知设置', link: '/config/notification'},
                    {text: '插件设置', link: '/config/plugin'},
                ]
            },
            {
                text: '更多',
                items: [
                    {text: '开发与编译', link: '/dev/'},
                    {text: '插件开发', link: '/dev/plugin'},
                    {text: '常见问题', link: '/faq'},
                    {text: '忘记密码', link: '/change-the-password'},
                    {text: '更新历史', link: '/history'},
                    {text: '关于与其他', link: '/other'},
                ]
            }
        ],
        sidebar: [
            {
                text: '入门与部署',
                items: [
                    {text: '快速开始', link: '/start'},
                    {text: '桌面端', link: '/deploy/desktop'},
                    {text: 'Docker 部署', link: '/deploy/docker'},
                    {text: 'Linux 部署', link: '/deploy/linux'},
                    {text: '参数与环境变量', link: '/args-and-env'},
                ]
            },
            {
                text: '使用指南',
                items: [
                    {
                        text: '添加订阅',
                        link: '/add-rss',
                        items: [
                            {text: '批量添加订阅', link: '/batch-add'},
                            {text: '自定义集数规则', link: '/custom-episode'},
                            {text: 'Chrome 订阅助手', link: '/chrome-extension'}
                        ]
                    },
                    {text: '合集下载', link: '/collection'},
                    {text: '视频播放', link: '/play'},
                    {text: 'MCP 工具', link: '/mcp'},
                ]
            },
            {
                text: '配置说明',
                items: [
                    {
                        text: '下载设置',
                        link: '/config/download/',
                        items: [
                            {text: 'qBittorrent', link: '/config/download/qbittorrent'}
                        ]
                    },
                    {
                        text: '基本设置',
                        collapsed: false,
                        items: [
                            {text: '页面设置', link: '/config/basic/page'},
                            {text: '添加订阅', link: '/config/basic/add'},
                            {text: '重命名设置', link: '/config/basic/rename'},
                            // 与 WebUI 的基本设置分组对应，独立展示配置和恢复指南。
                            {text: '刮削设置', link: '/config/basic/scrape'},
                            {text: 'RSS 设置', link: '/config/basic/rss'},
                            {text: 'Trackers', link: '/config/basic/trackers'},
                            {text: 'Bangumi', link: '/config/basic/bangumi'},
                            {text: '其他', link: '/config/basic/other'},
                            {text: '备份与恢复', link: '/config/basic/backup'},
                        ]
                    },
                    {text: '代理设置', link: '/config/proxy'},
                    {text: '安全设置', link: '/config/security'},
                    {text: '通知设置', link: '/config/notification'},
                    {text: '插件设置', link: '/config/plugin'}
                ]
            },
            {
                text: '参与开发',
                items: [
                    {text: '开发与编译', link: '/dev/'},
                    {text: '插件开发', link: '/dev/plugin'},
                ]
            },
            {
                text: '支持与更多',
                items: [
                    {text: '常见问题', link: '/faq'},
                    {text: '忘记密码', link: '/change-the-password'},
                    {text: '更新历史', link: '/history'},
                    {text: '关于与其他', link: '/other'}
                ]
            }
        ],
        socialLinks: [
            {
                icon: 'github',
                link: 'https://github.com/wushuo894/ani-rss'
            },
            {
                icon: 'telegram',
                link: "https://t.me/ani_rss"
            }
        ],
        search: {
            provider: 'local',
            options: {
                miniSearch: {
                    searchOptions: {
                        fuzzy: 0.2,
                        prefix: true,
                        boost: {
                            title: 4,
                            titles: 2,
                            text: 1
                        }
                    }
                },
                locales: {
                    root: {
                        translations: {
                            button: {
                                buttonText: '搜索文档',
                                buttonAriaLabel: '搜索文档'
                            },
                            modal: {
                                noResultsText: '无法找到相关结果',
                                resetButtonTitle: '清除查询条件',
                                footer: {
                                    selectText: '选择',
                                    navigateText: '切换',
                                    closeText: '关闭'
                                }
                            }
                        }
                    }
                }
            }
        },
        docFooter: {
            prev: '上一篇',
            next: '下一篇'
        },
        darkModeSwitchLabel: '外观',
        lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式',
        returnToTopLabel: '返回顶部',
        sidebarMenuLabel: '菜单',
        editLink: {
            pattern: 'https://github.com/wushuo894/ani-rss-docs/edit/main/docs/:path',
            text: '在 GitHub 上编辑此页面'
        },
        lastUpdated: {
            text: '最后更新于',
            formatOptions: {
                dateStyle: 'short',
                timeStyle: 'medium'
            }
        },
        outline: {
            level: 'deep',
            label: '页面导航'
        },
        footer: {
            message: '基于 GPL-2.0 许可发布',
            copyright: 'Copyright © 2024-2026 wushuo894'
        },
        notFound: {
            title: '页面未找到',
            quote: '页面不存在, 将在3秒后自动跳转到首页',
            linkText: '回到首页'
        }
    },
    head: [
        [
            "meta",
            {
                name: "author", content: "wushuo894,wushuo894@outlook.com"
            },
        ],
        [
            "meta",
            {
                name: "keywords",
                content: "ani-rss,ass,rss,动漫,动漫下载,qBittorrent"
            },
        ],
        ['link', {rel: 'icon', href: '/favicon.ico'}],
        ['script', {src: 'https://www.googletagmanager.com/gtag/js?id=G-NDNNT54HQM', async: true}],
        ['script', {src: '/custom.js', defer: true}],
        ['meta', {name: "theme-color", id: "themeColorMeta", content: "#ffffff"}],
    ],
    transformHead(context) {
        const {title, description, head, pageData} = context;
        const site_name = "ANI-RSS"
        const image = `${SITE_URL}/og-cover.png`

        // 根据页面相对路径生成规范 URL（适配 cleanUrls）
        const rel = (pageData?.relativePath || '')
            .replace(/(^|\/)index\.md$/, '$1')
            .replace(/\.md$/, '')
        const pageUrl = rel ? `${SITE_URL}/${rel}` : `${SITE_URL}/`

        const newHead = [
            ["link", {rel: "canonical", href: pageUrl}],

            // Open Graph
            ["meta", {property: "og:type", content: "website"}],
            ["meta", {property: "og:title", content: title}],
            ["meta", {property: "og:description", content: description}],
            ["meta", {property: "og:url", content: pageUrl}],
            ["meta", {property: "og:site_name", content: site_name}],
            ["meta", {property: "og:image", content: image}],
            ["meta", {property: "og:image:width", content: "1200"}],
            ["meta", {property: "og:image:height", content: "630"}],
            ["meta", {property: "og:locale", content: "zh_CN"}],

            // Twitter Cards
            ["meta", {name: "twitter:card", content: "summary_large_image"}],
            ["meta", {name: "twitter:title", content: title}],
            ["meta", {name: "twitter:description", content: description}],
            ["meta", {name: "twitter:image", content: image}],
        ]

        head.push(...newHead)
    },
    lastUpdated: true,
    markdown: {
        image: {
            lazyLoading: true
        }
    },
    sitemap: {
        hostname: SITE_URL
    },
    vite: {
        ssr: {
            noExternal: ['vuetify']
        },
        build: {
            chunkSizeWarningLimit: 1000,
            rolldownOptions: {
                output: {
                    codeSplitting: {
                        groups: [
                            {
                                name: 'vuetify',
                                test: /node_modules[\\/]vuetify/,
                                priority: 20
                            }
                        ]
                    }
                }
            }
        },
        plugins: [
            {
                name: 'ani-css-layer-order',
                enforce: 'post',
                // 编译打包时将 @layer 顺序前置到主样式第 0 字节，避免 @layer __vitepress_base 排在 vuetify-* 之后覆盖组件样式
                generateBundle(_, bundle) {
                    const layerHeader = '@layer __vitepress_base,vuetify-core,vuetify-components,vuetify-overrides,vuetify-utilities,vuetify-final;';
                    for (const asset of Object.values(bundle)) {
                        if (
                            asset.type === 'asset' &&
                            asset.fileName.endsWith('.css') &&
                            typeof asset.source === 'string' &&
                            asset.source.includes('@layer __vitepress_base')
                        ) {
                            asset.source = layerHeader + asset.source;
                        }
                    }
                }
            },
            compression({
                // 关闭冗余压缩日志
                verbose: false,
                disable: false,
                threshold: 10240,
                algorithm: 'gzip',
                ext: '.gz'
            }),
        ]
    }
})
