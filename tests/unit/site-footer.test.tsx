import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { SiteFooter } from "../../src/presentation/ui/SiteFooter";

describe("SiteFooter", () => {
  it("links the English reminder tools from public pages", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <SiteFooter />
      </MemoryRouter>,
    );

    const info = screen.getByRole("navigation", { name: "Site information" });
    expect(info.querySelector('a[href="/blog"]')).not.toBeNull();
    expect(info).toHaveTextContent("Blog");

    const tools = screen.getByRole("navigation", { name: "Reminder tools" });
    expect(tools).toHaveTextContent("Online reminder");
    expect(tools).toHaveTextContent("Email reminder");
    expect(tools).toHaveTextContent("Meeting reminder");
    expect(tools).toHaveTextContent("Deadline reminder");
    expect(tools.querySelectorAll("a")).toHaveLength(4);
  });

  it("uses the Chinese peers on Chinese pages", () => {
    render(
      <MemoryRouter initialEntries={["/zh"]}>
        <SiteFooter />
      </MemoryRouter>,
    );

    const info = screen.getByRole("navigation", { name: "网站导航" });
    expect(info.querySelector('a[href="/zh/blog"]')).not.toBeNull();

    const tools = screen.getByRole("navigation", { name: "提醒工具" });
    expect(tools.querySelector('a[href="/zh/online-reminder"]')).not.toBeNull();
    expect(tools.querySelector('a[href="/zh/email-reminder"]')).not.toBeNull();
    expect(
      tools.querySelector('a[href="/zh/meeting-reminder"]'),
    ).not.toBeNull();
    expect(
      tools.querySelector('a[href="/zh/deadline-reminder"]'),
    ).not.toBeNull();
  });
});
