import { useLocation } from "react-router";

import { BrandLogo } from "./BrandLogo";

export function SiteFooter() {
  const location = useLocation();
  const year = new Date().getUTCFullYear();
  const isZh = location.pathname.startsWith("/zh");
  return (
    <footer className="site-footer">
      <a
        className="site-footer-brand"
        href={isZh ? "/zh" : "/"}
        aria-label={isZh ? "Reminders.work 首页" : "Reminders.work home"}
      >
        <BrandLogo compact />
        <span>© {year} Reminders.work</span>
      </a>
      <nav aria-label={isZh ? "网站导航" : "Site information"}>
        <a href={isZh ? "/zh/import" : "/import"}>
          {isZh ? "日历同步" : "Calendar Sync"}
        </a>
        <a href={isZh ? "/zh/blog" : "/blog"}>{isZh ? "博客" : "Blog"}</a>
        <a href={isZh ? "/zh/about" : "/about"}>{isZh ? "关于" : "About"}</a>
        <a href={isZh ? "/zh/privacy" : "/privacy"}>
          {isZh ? "隐私" : "Privacy"}
        </a>
        <a href={isZh ? "/zh/contact" : "/contact"}>
          {isZh ? "联系反馈" : "Contact"}
        </a>
        <a href="https://github.com/fulln/reminder-work">GitHub</a>
      </nav>
      <nav aria-label={isZh ? "提醒工具" : "Reminder tools"}>
        <a href={isZh ? "/zh/online-reminder" : "/online-reminder"}>
          {isZh ? "在线提醒" : "Online reminder"}
        </a>
        <a href={isZh ? "/zh/email-reminder" : "/email-reminder"}>
          {isZh ? "邮箱提醒" : "Email reminder"}
        </a>
        <a href={isZh ? "/zh/meeting-reminder" : "/meeting-reminder"}>
          {isZh ? "会议提醒" : "Meeting reminder"}
        </a>
        <a href={isZh ? "/zh/deadline-reminder" : "/deadline-reminder"}>
          {isZh ? "截止日期提醒" : "Deadline reminder"}
        </a>
      </nav>
      {location.pathname === "/privacy" ||
      location.pathname === "/zh/privacy" ? (
        <p className="site-footer-note">
          {isZh
            ? "在适用的受监管地区，您也可以通过弹出式同意提示管理广告偏好。"
            : "Advertising choices can also be managed through the consent message shown where required."}
        </p>
      ) : null}
    </footer>
  );
}
