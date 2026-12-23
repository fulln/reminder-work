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

  it("exposes Online Reminder in primary marketing navigation", () => {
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
    expect(primaryNavigation).toHaveTextContent("Online Reminder");
    expect(primaryNavigation).not.toHaveTextContent("About");
    expect(primaryNavigation).not.toHaveTextContent("Privacy");
    expect(primaryNavigation).not.toHaveTextContent("Contact");
  });

  it("links Chinese Online Reminder to the localized public landing page", () => {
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
    expect(primaryNavigation).toHaveTextContent("在线提醒");
  });

  it("offers all four shared calendar entry points", () => {
    const router = createMemoryRouter([
      { path: "/", element: <SiteHeader locale="en" /> },
    ]);
    const { container } = render(<RouterProvider router={router} />);

    const productMenu = container
      .querySelector('nav[aria-label="Products"]')
      ?.closest("details");
    const productLinks = productMenu?.querySelectorAll("nav a");

    expect(productMenu).toHaveTextContent("Products");
    expect(productLinks).toHaveLength(4);
    expect(productMenu).toHaveTextContent("Calendar Skill");
    expect(productMenu).toHaveTextContent("Chrome / Edge");
    expect(productMenu).toHaveTextContent("Userscript");
    expect(productMenu).toHaveTextContent("Web tool");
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
