# Reminders.work UI/UX 设计规范与前端开发准则

> **版本**：v1.0 (2026-08)
> **适用范围**：Reminders.work 所有页面、组件、路由及交互设计。
> **核心原则**：原子设计（Atomic）、工具级精致质感（Linear/Cron/Apple 风格）、原生语义化、双语完备（i18n）、严格设计令牌约束。

---

## 1. 设计哲学与核心理念

1. **工具级质感（Instrument Aesthetic）**：
   - 界面是精密的效率仪器，而非泛滥的营销页面。
   - 去除一切冗余装饰、拒绝花哨插图与 Emoji 标签，强调清晰的时间、状态与触达渠道。
2. **渐进式展开（Progressive Disclosure）**：
   - 默认首屏呈现核心目标（输入或拖拽），解析或交互后平滑切换至双栏工作区或即时反馈，杜绝纵向无序无限堆叠。
3. **双语完备性（Bilingual First-Class Citizen）**：
   - 全站所有公开页面必须同时支持英文（`/*`）与中文（`/zh/*`）。
   - 必须在顶部 Header 提供常驻且即时的语言切换（`utilityLink`）。

---

## 2. 页面骨架与 Shell 架构规范

### 2.1 全局 Shell 规范 (`landing-shell`)

所有公开前台页面必须遵循统一的 HTML 结构与 Shell 容器：

```tsx
<main id="main-content" className="landing-shell">
  <SiteHeader
    navigation={isZh ? zhNavItems : enNavItems}
    locale={isZh ? "zh-CN" : "en"}
    utilityLink={{
      href: isZh ? peerEnHref : peerZhHref,
      label: isZh ? "English" : "中文",
      hrefLang: isZh ? "en" : "zh-CN",
    }}
  />

  {/* 核心业务容器（Hero / Instrument / Workspace） */}
  {children}
</main>
```

> **Header 语言切换规范**：`SiteHeader` 中的语言切换采用国际通用的「语言翻译/多语言（Languages / Translate 文-A）」图标，通过 `title` 和 `aria-label` 提供当前对端语言提示（如 `中文` / `English`），视觉上采用圆形低饱和度按钮，悬停高亮，保持全站顶栏极简现代质感。
> **Footer 统一性**：`root.tsx` 会在 `main` 容器外部自动渲染全局标准 `<SiteFooter />`，各子页面无需重复渲染 Footer。

### 2.2 路由双语对应规则

所有路由必须在 `src/presentation/routes.ts` 中成对注册，且拥有独立的路由处理文件以满足 React Router 类型生成系统：

| 业务页面           | 英文路由 (默认) | 中文路由          | 路由文件约定                               |
| :----------------- | :-------------- | :---------------- | :----------------------------------------- |
| **首页**           | `/`             | `/zh`             | `home.tsx` / `zh-home.tsx`                 |
| **日历导入与同步** | `/import`       | `/zh/import`      | `import.tsx` / `zh-import.tsx`             |
| **关于我们**       | `/about`        | `/zh/about`       | `about.tsx` / `zh-about.tsx`               |
| **隐私政策**       | `/privacy`      | `/zh/privacy`     | `privacy.tsx` / `zh-privacy.tsx`           |
| **联系与反馈**     | `/contact`      | `/zh/contact`     | `contact.tsx` / `zh-contact.tsx`           |
| **景点博客索引**   | `/blog`         | `/zh/blog`        | `blog.tsx` / `zh-blog.tsx`                 |
| **景点博客文章**   | `/blog/:slug`   | `/zh/blog/:slug`  | `blog-article.tsx` / `zh-blog-article.tsx` |
| **场景能力专题页** | `/:capability`  | `/zh/:capability` | `capabilities.tsx` / `zh-capabilities.tsx` |

---

## 3. 设计令牌（Design Tokens）与样式规范

所有样式必须使用 `src/styles/tokens.css` 中声明的语义化 CSS 变量，**严禁使用硬编码 Hex/RGB/HSL 颜色**。

### 3.1 颜色系统（Color Tokens）

| 令牌名称           | 值        | 语义说明                              |
| :----------------- | :-------- | :------------------------------------ |
| `--color-canvas`   | `#f7f8fa` | 全局背景底色                          |
| `--color-surface`  | `#ffffff` | 卡片、输入框激活态、工作区主表面      |
| `--color-ink`      | `#111827` | 主标题、重要文字、深色强调            |
| `--color-muted`    | `#667085` | 副标题、占位符、辅助时间元数据        |
| `--color-border`   | `#d9dde5` | 默认边框、卡片分割线                  |
| `--color-signal`   | `#2457ff` | 主交互按钮（CTA）、高亮徽章、选中边框 |
| `--color-due`      | `#d97706` | 截止日期警示、高优先级标记            |
| `--color-complete` | `#138a5b` | 已完成状态、动态同步在线状态（Live）  |
| `--color-error`    | `#b42318` | 校验失败、错误提示                    |

_需要半透明遮罩或浅色背景时，必须使用 `color-mix(in srgb, var(--token) X%, transparent)`。_

### 3.2 字体排印（Typography）

| 令牌名称           | 字体族                                         | 适用场景                           |
| :----------------- | :--------------------------------------------- | :--------------------------------- |
| `--font-display`   | `"Sora", "Avenir Next", sans-serif`            | 大标题（H1）、品牌 Wordmark        |
| `--font-interface` | `"IBM Plex Sans", "Avenir", sans-serif`        | 正文、说明文本、按钮文本、表单标签 |
| `--font-time`      | `"IBM Plex Mono", "SFMono-Regular", monospace` | 时间戳、时区代码、URL 链接、验证码 |

### 3.3 间距与圆角（Spacing & Radii）

- **间距**：`--space-1` (0.5rem), `--space-2` (1rem), `--space-3` (1.5rem), `--space-4` (2rem), `--space-5` (3rem), `--space-6` (4rem)。
- **圆角**：`--radius-small` (0.5rem - 按钮/输入框), `--radius-medium` (1rem - 内部卡片/弹窗), `--radius-large` (1.5rem - 主工作台卡片)。
- **阴影**：`--shadow-instrument` (`0 1.5rem 4rem rgb(17 24 39 / 10%)`)。

---

## 4. 交互组件设计模式

### 4.1 工作台双栏拆分模式（Split-View Workspace）

当处理复杂数据浏览与操作（如日历导入工坊、管理面板）时，必须采用桌面双栏、移动端优雅降级单列：

- **左栏（65% 宽度，滚动浏览）**：内容检查器（Segmented Tabs、实时搜索、勾选、卡片列表）。
- **右栏（35% 宽度，Sticky 吸顶）**：主要行动中心（Primary Action / 动态 Webcal 生成 / 快捷导出），保持核心操作始终触手可及。

### 4.2 按钮层级模式

1. **Primary Action** (`btnActionPrimary` / `--color-signal` 纯色背景)：用于页面唯一的最关键行动（如“一键订阅到 iPhone”、“生成提醒”）。
2. **Secondary Action** (`btnActionSecondary` / 白色背景 + 边框)：用于辅助行动（如“添加至 Google 日历”）。
3. **Ghost / Tertiary Action**：透明背景无框或轻微底色（如“更换文件”）。

---

## 5. 代码质量与持续集成门禁（CI Governance）

在提交与部署前，必须运行并通过完整的自动化门禁检验流水线：

```bash
npm run format              # Prettier 代码格式化
npm run typecheck           # TypeScript 完整类型校验
npm run architecture:check  # 依赖边界 & 架构分层校验 (Dependency Cruiser)
npm test                    # 自动化单元测试 & 契约测试 (Vitest)
npm run performance:check   # 客户端 JS/CSS Gzip 体积预算检验
```

### 规则底线：

- **禁止绕过设计令牌**：禁止在 CSS Modules 中写入硬编码颜色（`rgb(...)` 或 `#hex`）。
- **禁止跳过架构边界**：Presentation 层禁止直接越级访问 Infrastructure 细节，必须通过 Domain / Application Contracts。
- **禁止无保护导出**：生成的动态订阅与邮件通知必须包含安全防滥用机制与反爬标记（`X-Robots-Tag: noindex, nofollow`）。
