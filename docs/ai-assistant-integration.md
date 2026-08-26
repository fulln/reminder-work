# AI 页面内嵌助手

Reminders.work 提供两种不依赖第三方 AI API 的内嵌方式。它们支持
ChatGPT、Claude、Gemini 和 DeepSeek，只读取当前页面中最近一段完整的
`BEGIN:VCALENDAR` 到 `END:VCALENDAR` 代码。

## 油猴脚本

1. 安装 Tampermonkey 或 Violentmonkey。
2. 打开 `https://reminders.work/reminders-work.user.js` 并确认安装。
3. 在支持的 AI 输入框底部操作栏点击“规整行程”。转换提示词会直接填入
   当前输入框，但不会自动发送。
4. AI 生成 `.ics` 后，同一位置的按钮会变为“获取日历链接”；点击后会创建
   Reminders.work 日历共享订阅，并自动把对应 URL 复制到剪贴板。
5. 第一次生成链接需要登录 Reminders.work；登录状态下后续均为一键完成。

## Chrome / Edge 扩展

1. 打开浏览器扩展管理页并启用开发者模式。
2. 选择“加载已解压的扩展程序”。
3. 选择仓库中的 `integrations/browser-extension` 目录。

扩展与油猴脚本使用相同流程。按钮会跟随输入框操作栏，而不是遮挡页面的
悬浮面板。扩展只申请写入剪贴板权限，用于复制生成的 URL；不申请浏览历史、
账号、网络请求或存储权限，只在声明的 AI 页面注入界面。

## 传输安全

- Reminders.work 只接受来自明确允许的 AI 域名的 `postMessage`。
- 接收窗口必须由 AI 页面内的助手直接打开。
- 负载必须是小于 1 MB 的完整 iCalendar 文本。
- 对话中的其他文字不会传输，通知设置仍然默认关闭。
- 共享链接只能在已登录状态下创建，避免第三方页面匿名滥用存储接口。
