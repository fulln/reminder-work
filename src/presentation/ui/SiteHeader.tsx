import { Form, Link, useRouteLoaderData } from "react-router";

import type { loader as rootLoader } from "../root";
import { BrandLogo } from "./BrandLogo";
import styles from "./SiteHeader.module.css";

const skillReleaseUrl =
  "https://github.com/fulln/reminder-work/releases/tag/reminders-work-calendar-v0.1.0";

export function SiteHeader({
  utilityLink,
  locale = "en",
  showAuthControl = true,
}: {
  readonly utilityLink?: {
    readonly href: string;
    readonly label: string;
    readonly hrefLang?: string;
  };
  readonly locale?: "en" | "zh-CN";
  readonly showAuthControl?: boolean;
}) {
  const rootData = useRouteLoaderData<typeof rootLoader>("root");
  const user = rootData?.user ?? null;
  const primaryNavigation =
    locale === "zh-CN"
      ? [
          { href: "/zh/import", label: "日历同步" },
          { href: "/zh/blog", label: "博客" },
          { href: "/zh/about", label: "关于" },
          { href: "/zh/privacy", label: "隐私" },
          { href: "/zh/contact", label: "联系" },
        ]
      : [
          { href: "/import", label: "Calendar Sync" },
          { href: "/blog", label: "Blog" },
          { href: "/about", label: "About" },
          { href: "/privacy", label: "Privacy" },
          { href: "/contact", label: "Contact" },
        ];
  const initials =
    user === null
      ? "U"
      : user.displayName
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((part) => part.charAt(0).toUpperCase())
          .join("");

  return (
    <header
      className={`site-header ${styles.header ?? ""}`}
      data-authenticated={user !== null}
    >
      <a
        className={`wordmark ${styles.brandLink ?? ""}`}
        href={locale === "zh-CN" ? "/zh" : "/"}
        aria-label={
          locale === "zh-CN" ? "Reminders.work 首页" : "Reminders.work home"
        }
      >
        <BrandLogo />
      </a>
      <div className={styles.navigation}>
        <nav
          className={styles.marketingNav}
          aria-label={locale === "zh-CN" ? "产品导航" : "Product"}
        >
          <details className={styles.productMenu}>
            <summary>
              {locale === "zh-CN" ? "产品" : "Products"}
              <span aria-hidden="true">▾</span>
            </summary>
            <nav
              className={styles.productPopover}
              aria-label={locale === "zh-CN" ? "产品选项" : "Products"}
            >
              <a href={skillReleaseUrl}>Calendar Skill</a>
              <a href="/reminders-work-ai-helper-chrome.zip" download>
                Chrome / Edge
              </a>
              <a href="/reminders-work.user.js">
                {locale === "zh-CN" ? "油猴脚本" : "Userscript"}
              </a>
              <a href={locale === "zh-CN" ? "/zh/import" : "/import"}>
                {locale === "zh-CN" ? "网页版" : "Web tool"}
              </a>
            </nav>
          </details>
          {primaryNavigation.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      <div className={styles.controls}>
        {utilityLink ? (
          <Link
            className={styles.utilityLink}
            to={utilityLink.href}
            hrefLang={utilityLink.hrefLang}
            title={utilityLink.label}
            aria-label={utilityLink.label}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m5 8 6 6" />
              <path d="m4 14 6-6 2-3" />
              <path d="M2 5h12" />
              <path d="M7 2h1" />
              <path d="m22 22-5-10-5 10" />
              <path d="M14 18h6" />
            </svg>
          </Link>
        ) : null}
        {!showAuthControl ? null : user === null ? (
          <a
            className={styles.authLink}
            href={rootData?.authLoginUrl ?? "/auth/login"}
          >
            {locale === "zh-CN" ? "登录" : "Sign in"}
          </a>
        ) : (
          <details className={styles.accountMenu}>
            <summary
              className={styles.identity}
              title={user.displayName}
              aria-label={
                locale === "zh-CN"
                  ? `${user.displayName} 的账户菜单`
                  : `Account menu for ${user.displayName}`
              }
            >
              <span className={styles.avatar} aria-hidden="true">
                {initials}
              </span>
              <span className={styles.identityName}>{user.displayName}</span>
              <span className={styles.menuChevron} aria-hidden="true">
                ▾
              </span>
            </summary>
            <div className={styles.accountPopover}>
              <div className={styles.accountSummary}>
                <span className={styles.avatar} aria-hidden="true">
                  {initials}
                </span>
                <span>
                  <small>
                    {locale === "zh-CN" ? "已登录" : "Signed in as"}
                  </small>
                  <strong>{user.displayName}</strong>
                </span>
              </div>
              <nav
                className={styles.accountMenuLinks}
                aria-label={
                  locale === "zh-CN" ? "账户功能" : "Account sections"
                }
              >
                <Link to="/reminders">
                  {locale === "zh-CN" ? "提醒管理" : "Reminders"}
                </Link>
                <Link to="/settings/email">
                  {locale === "zh-CN" ? "投递设置" : "Delivery settings"}
                </Link>
              </nav>
              <Form
                className={styles.logoutForm}
                method="post"
                action="/auth/logout"
              >
                <button className={styles.logoutButton} type="submit">
                  {locale === "zh-CN" ? "退出登录" : "Sign out"}
                </button>
              </Form>
            </div>
          </details>
        )}
      </div>
    </header>
  );
}
