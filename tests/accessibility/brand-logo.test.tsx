import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { BrandLogo } from "../../src/presentation/ui/BrandLogo";

describe("BrandLogo", () => {
  it("keeps the wordmark readable while hiding the decorative mark", () => {
    const { container } = render(<BrandLogo />);

    expect(container).toHaveTextContent("Reminders.work");
    expect(document.querySelector("svg")).not.toBeInTheDocument();
  });

  it("supports an icon-only compact treatment", () => {
    const { container } = render(<BrandLogo compact />);

    expect(container.firstChild).toHaveAttribute("data-compact", "true");
    expect(screen.queryByText("Reminders.work")).not.toBeInTheDocument();
    expect(document.querySelector("svg")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });
});
