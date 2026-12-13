<script setup>
import NotificationStatusGrid from '../components/notification/NotificationStatusGrid.vue'
import NotificationGuide from '../components/notification/NotificationGuide.vue'
import NotificationTemplatePlayground from '../components/notification/NotificationTemplatePlayground.vue'
</script>

# 通知

在「设置 → 通知」中可添加多条通知配置，支持多渠道消息推送、下载后的自动处理（刷新媒体库、移动文件、OpenList 上传等），也可通过[插件](/config/plugin)扩展更多通知渠道（如飞书机器人、Plex 媒体库刷新等）。

## 快速配置

1. 点击「添加通知」，选择渠道并填写地址、密钥或目标路径。
2. 勾选需要接收的[通知状态](#notification-status)，打开「开启」并点击「测试」验证。
3. 保存弹窗后，点击设置页右上角的 **「保存」**。
4. 在对应订阅中开启 **「通知」** 开关。

::: tip 生效条件
需同时满足：通知配置已启用、勾选了对应事件、订阅自身已开启「通知」。修改后记得点击右上角「保存」。
:::

::: details 通用设置与「测试」按钮说明
- **通用项**：支持填写「备注」、设置处理「顺序」（数值越小越优先，默认 `10`）与「重试」次数（默认 `3`，`0` 为不重试）。
- **测试行为**：消息渠道 / Emby / Shell 会实际触发请求或命令；文件移动与 OpenList 上传仅校验配置与凭据，不会真正移动或上传文件。
:::

## 通知状态 {#notification-status}

<NotificationStatusGrid />

::: warning 下载器限制
Aria2 不支持「下载完成」事件，无法触发文件移动与 OpenList 上传（详见[下载工具](/config/download/#下载工具)）。
:::

## 消息渠道

<NotificationGuide mode="channels" />

## 自动处理

<NotificationGuide mode="actions" />

## 通知模板 {#notification-template}

全局模板定义统一正文（勿在全局模板中写 `${notification}`），渠道模板默认保留 `${notification}` 引用全局模板。

<NotificationTemplatePlayground />

## 常见问题

::: details 测试能收到，但实际事件没有通知？
确认 4 点：已点击设置页「保存」；通知已启用且勾选了对应状态；订阅已开启「通知」；下载器支持该事件（缺集 / 订阅完结 / 摸鱼检测需开启对应功能）。
:::

::: details Docker 部署时服务地址怎么填？
需填写 **ANI-RSS 容器内可达** 的地址（同网络可用容器服务名，如 `http://astrbot:6185`），不能直接填 `127.0.0.1` 访问其他容器；文件移动目录也需映射进容器。
:::

::: details AstrBot 报错或文件未移动 / 上传？
- **AstrBot**：`401` 检查 API Key；`403` 检查 `im`（发图需加 `file`）权限；`404` 检查根地址与版本（需 v4.18.0+）。
- **文件移动 / OpenList**：确认勾选了「下载完成」且 ANI-RSS 对源文件有读取权限，具体失败原因请查看日志。
:::
