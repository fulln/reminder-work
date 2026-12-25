import { Form, Link, useRouteLoaderData } from "react-router";

import type { loader as rootLoader } from "../root";
import { BrandLogo } from "./BrandLogo";
import styles from "./SiteHeader.module.css";

const englishNavigation = [
  { href: "/online-reminder", label: "Online Reminder" },
  { href: "/x-follow-reminder", label: "X Cooldown" },
  { href: "/email-reminder", label: "Email Reminder" },
  { href: "/recurring-reminder", label: "Recurring" },
  { href: "/follow-up-reminder", label: "Follow-up" },
  { href: "/import", label: "Calendar Sync" },
  { href: "/blog", label: "Blog" },
] as const;

const chineseNavigation = [
  { href: "/zh/online-reminder", label: "在线提醒" },
  { href: "/zh/x-follow-reminder", label: "X关注冷却计时" },
  { href: "/zh/email-reminder", label: "邮箱提醒" },
  { href: "/zh/recurring-reminder", label: "周期提醒" },
  { href: "/zh/follow-up-reminder", label: "跟进提醒" },
  { href: "/zh/import", label: "日历同步" },
  { href: "/zh/blog", label: "博客" },
] as const;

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
    locale === "zh-CN" ? chineseNavigation : englishNavigation;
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
          {primaryNavigation.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      <div className={styles.controls}>
        <a
          className={styles.utilityLink}
          href="https://x.com/fulln16"
          target="_blank"
          rel="noopener noreferrer"
          title="X (@fulln16)"
          aria-label="X (@fulln16)"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>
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
