import { render } from "@testing-library/react";
import type * as ReactRouter from "react-router";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { SiteHeader } from "../../src/presentation/ui/SiteHeader";

vi.mock("react-router", async (importOriginal) => {
  const actual = await importOriginal<typeof ReactRouter>();
  return {
    ...actual,
    useRouteLoaderData: () => ({
      user: { id: "user-1", displayName: "Ada" },
    }),
  };
});

describe("SiteHeader", () => {
  it("keeps account destinations inside the account menu", () => {
    const router = createMemoryRouter([
      { path: "/", element: <SiteHeader locale="en" /> },
    ]);
    const { container } = render(<RouterProvider router={router} />);

    const header = container.querySelector("header");
    const primaryNavigation = header?.children.item(1);
    const accountMenu = container
      .querySelector('nav[aria-label="Account sections"]')
      ?.closest("details");

    expect(primaryNavigation).not.toHaveTextContent("Delivery");
    expect(accountMenu).toHaveTextContent("Reminders");
    expect(accountMenu).toHaveTextContent("Delivery settings");
  });

  it("exposes SEO capability links in primary marketing navigation", () => {
    const router = createMemoryRouter([
      { path: "/", element: <SiteHeader locale="en" /> },
    ]);
    const { container } = render(<RouterProvider router={router} />);
    const primaryNavigation = container.querySelector(
      'nav[aria-label="Product"]',
    );

    expect(
      primaryNavigation?.querySelector('a[href="/online-reminder"]'),
    ).not.toBeNull();
    expect(
      primaryNavigation?.querySelector('a[href="/x-follow-reminder"]'),
    ).not.toBeNull();
    expect(
      primaryNavigation?.querySelector('a[href="/email-reminder"]'),
    ).not.toBeNull();
    expect(
      primaryNavigation?.querySelector('a[href="/recurring-reminder"]'),
    ).not.toBeNull();
    expect(
      primaryNavigation?.querySelector('a[href="/follow-up-reminder"]'),
    ).not.toBeNull();
    expect(
      primaryNavigation?.querySelector('a[href="/import"]'),
    ).not.toBeNull();
    expect(primaryNavigation?.querySelector('a[href="/blog"]')).not.toBeNull();
    expect(primaryNavigation).toHaveTextContent("Online Reminder");
    expect(primaryNavigation).toHaveTextContent("X Cooldown");
    expect(primaryNavigation).toHaveTextContent("Email Reminder");
    expect(
      container.querySelector('header a[href="https://x.com/fulln16"]'),
    ).not.toBeNull();
    expect(primaryNavigation).toHaveTextContent("Recurring");
    expect(primaryNavigation).toHaveTextContent("Follow-up");
    expect(primaryNavigation).toHaveTextContent("Calendar Sync");
    expect(primaryNavigation).toHaveTextContent("Blog");
    expect(primaryNavigation).not.toHaveTextContent("Products");
    expect(primaryNavigation).not.toHaveTextContent("About");
    expect(primaryNavigation).not.toHaveTextContent("Privacy");
    expect(primaryNavigation).not.toHaveTextContent("Contact");
  });

  it("links Chinese SEO pages to localized public landing pages", () => {
    const router = createMemoryRouter([
      { path: "/", element: <SiteHeader locale="zh-CN" /> },
    ]);
    const { container } = render(<RouterProvider router={router} />);
    const primaryNavigation = container.querySelector(
      'nav[aria-label="产品导航"]',
    );

    expect(
      primaryNavigation?.querySelector('a[href="/zh/online-reminder"]'),
    ).not.toBeNull();
    expect(
      primaryNavigation?.querySelector('a[href="/zh/x-follow-reminder"]'),
    ).not.toBeNull();
    expect(
      primaryNavigation?.querySelector('a[href="/zh/email-reminder"]'),
    ).not.toBeNull();
    expect(
      primaryNavigation?.querySelector('a[href="/zh/recurring-reminder"]'),
    ).not.toBeNull();
    expect(
      primaryNavigation?.querySelector('a[href="/zh/follow-up-reminder"]'),
    ).not.toBeNull();
    expect(primaryNavigation).toHaveTextContent("在线提醒");
    expect(primaryNavigation).toHaveTextContent("X关注冷却计时");
    expect(primaryNavigation).toHaveTextContent("邮箱提醒");
    expect(primaryNavigation).toHaveTextContent("周期提醒");
    expect(primaryNavigation).toHaveTextContent("跟进提醒");
    expect(primaryNavigation).toHaveTextContent("日历同步");
    expect(primaryNavigation).toHaveTextContent("博客");
    expect(primaryNavigation).not.toHaveTextContent("产品");
  });

  it("does not keep a Products dropdown in the header", () => {
    const router = createMemoryRouter([
      { path: "/", element: <SiteHeader locale="en" /> },
    ]);
    const { container } = render(<RouterProvider router={router} />);

    expect(container.querySelector('nav[aria-label="Products"]')).toBeNull();
    expect(container.querySelector("header details.productMenu")).toBeNull();
    expect(container.textContent).not.toContain("Calendar Skill");
    expect(container.textContent).not.toContain("Userscript");
  });

  it("links the blog from primary marketing navigation", () => {
    const router = createMemoryRouter([
      { path: "/", element: <SiteHeader locale="en" /> },
    ]);
    const { container } = render(<RouterProvider router={router} />);
    const primaryNavigation = container.querySelector(
      'nav[aria-label="Product"]',
    );
    expect(primaryNavigation?.querySelector('a[href="/blog"]')).not.toBeNull();
    expect(primaryNavigation).toHaveTextContent("Blog");
  });
});
