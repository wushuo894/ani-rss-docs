<script setup>
import NotificationStatusGrid from '../components/notification/NotificationStatusGrid.vue'
import NotificationGuide from '../components/notification/NotificationGuide.vue'
import NotificationTemplatePlayground from '../components/notification/NotificationTemplatePlayground.vue'
</script>

# 通知

在「设置 → 通知」中，可以添加多条通知配置，将订阅事件发送到不同渠道，也可以在下载完成后刷新媒体库、移动文件或上传至 OpenList。

## 快速配置

1. 点击「添加通知」，选择通知类型。
2. 填写对应渠道的地址、密钥或目标位置，建议添加备注以便区分。
3. 勾选需要接收的[通知状态](#notification-status)，并打开「开启」开关。
4. 点击「测试」，确认目标渠道收到消息，或根据下文说明确认自动处理配置。
5. 点击「确定」关闭弹窗，再点击设置页右上角的「保存」。
6. 在需要接收通知的订阅中，打开该订阅的「通知」开关。

::: tip 通知需要同时满足三个条件
通知配置已启用、勾选了对应的事件状态、订阅自身开启了「通知」。关闭订阅的「通知」会跳过该订阅的所有通知处理，包括文件移动和 OpenList 上传。
:::

<img src="/image/screenshot/notification-screenshot.webp" alt="通知配置示例（浅色模式）" class="light-only dialog-screenshot">
<img src="/image/screenshot/notification-screenshot-dark.webp" alt="通知配置示例（深色模式）" class="dark-only dialog-screenshot">

### 管理与测试

通知卡片标题旁的**实心绿点**表示已启用，**空心灰点**表示已禁用；点击「···」可快速启用、禁用、编辑或删除通知（修改后仍需点击设置页右上角的「保存」）。

::: details 通用设置项与「测试」按钮行为说明

#### 每条通知的通用设置

| 设置 | 说明 |
| --- | --- |
| 备注 | 用于区分同一类型的多条配置，例如「私人 Telegram」「家庭群」 |
| 通知状态 | 选择触发这条通知的事件，可以多选 |
| 顺序 | 数值越小越先处理，默认 `10` |
| 重试 | 默认 `3`，设为 `0` 时不重试 |
| 开启 | 控制这条通知是否参与事件处理 |

#### 「测试」会做什么

「测试」使用示例订阅，不会替代实际事件的触发条件，也不会保存设置：

| 类型 | 测试行为 |
| --- | --- |
| 消息渠道 | 实际向目标渠道发送测试消息 |
| Emby 媒体库刷新 | 实际请求刷新所选媒体库，测试时不等待配置的延迟 |
| 执行外部程序 | 实际执行填写的命令 |
| 文件移动 | 只检查是否勾选「下载完成」，不移动文件 |
| OpenList 上传 | 检查是否勾选「下载完成」，并请求 OpenList 验证访问凭据，不上传文件 |

消息通知请以目标渠道实际收到消息为准；文件移动和上传还需要在真实下载完成后确认结果。

:::

## 通知状态 {#notification-status}

<NotificationStatusGrid />

::: warning 下载完成的限制
Aria2 不支持下载完成通知，因此也不能通过该事件触发文件移动和 OpenList 上传。各下载器的支持情况见[下载工具](/config/download#下载工具)。
:::

## 消息渠道

以下渠道用于接收消息。带有「通知模版」输入框的渠道，默认填写 `${notification}`，表示沿用[全局通知模板](#notification-template)。

<NotificationGuide mode="channels" />

## 自动处理

这些类型同样在通知中配置，遵循相同的启用开关、触发状态和处理顺序。

<NotificationGuide mode="actions" />

## 通知模板 {#notification-template}

- **全局模板**：在通知页面顶部展开「通知模板」编辑，统一定义通知正文（不要在全局模板中填写 `${notification}`）。
- **渠道模板**：在单条通知的「通知模版」中编辑，默认 `${notification}` 引用全局模板，也可单独自定义。
- **Webhook**：直接在 URL 和 Body 中使用变量，没有单独的渠道模板输入框。

<NotificationTemplatePlayground />

## 常见问题

::: details 测试能收到，但实际事件没有通知？
依次确认：
1. 修改后已点击设置页右上角的「保存」。
2. 通知配置已启用，且勾选了实际发生的事件状态。
3. 对应订阅已开启「通知」。
4. 使用的下载器支持该事件；「订阅完结」「缺集」「摸鱼检测」还需开启对应功能。

测试使用示例事件，不代表所有实际触发条件都已满足。
:::

::: details Docker 部署中应该填写哪个服务地址？
服务地址必须能从 **ANI-RSS 容器内部** 访问。同一 Docker 网络内可使用服务名（例如 `http://astrbot:6185`）；其他部署方式填写可达的主机地址和映射端口。

`127.0.0.1` 指向 ANI-RSS 容器自身，不能直接用它访问另一个独立容器。文件移动使用的目录也必须映射进 ANI-RSS 容器。
:::

::: details AstrBot 返回错误或目标会话收不到消息？
| 现象 | 排查方向 |
| --- | --- |
| HTTP 401 | API Key 是否正确、是否已被撤销 |
| HTTP 403 | API Key 是否具有 `im` 权限；发送图片时还需 `file` 权限 |
| HTTP 404 或响应格式不正确 | 服务根地址、反向代理路径和 AstrBot 版本是否正确 |
| 目标会话未收到 | UMO 是否来自目标会话、对应机器人是否在线，查看测试反馈和 AstrBot 日志 |
:::

::: details 文件没有移动或没有上传到 OpenList？
确认已勾选「下载完成」，并检查订阅的「通知」开关、下载器支持情况（Aria2 不支持）及 ANI-RSS 对源文件的读取权限。

文件移动的「测试」不执行移动，OpenList 上传的「测试」也不会上传文件。实际处理失败时，请结合 ANI-RSS 日志检查本地路径、目标目录和访问凭据。
:::
