import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { ReminderView } from "../../src/application/use-cases/get-reminder-view";
import { ReminderManagement } from "../../src/presentation/features/reminder-management/ReminderManagement";

vi.mock(
  "../../src/presentation/features/reminder-composer/LiveCountdown",
  () => ({
    LiveCountdown: ({ title }: { readonly title: string }) => (
      <div data-testid="live-countdown">Countdown for {title}</div>
    ),
  }),
);

const activeView: ReminderView = {
  title: "Send launch brief",
  version: 1,
  status: "active",
  schedule: {
    kind: "once",
    anchorLocal: "2026-08-12T09:00",
    timeZone: "Asia/Shanghai",
    resolvedUtc: "2026-08-12T01:00:00.000Z",
    recurrence: null,
    leadOffsetsMinutes: [],
  },
  actions: ["complete", "snooze", "reschedule", "cancel"],
  channels: ["email"],
  deliveryLabel: "Email",
  maskedRecipient: "o***r@example.com",
};

function renderManagement(view: ReminderView, manageToken?: string) {
  const router = createMemoryRouter([
    {
      path: "/",
      element: <ReminderManagement view={view} manageToken={manageToken} />,
    },
  ]);
  return render(<RouterProvider router={router} />);
}

describe("ReminderManagement", () => {
  it("renders Google-style hierarchy with live countdown for active reminders", () => {
    renderManagement(activeView, "manage-token");

    expect(screen.getByText("Secure reminder link")).toBeInTheDocument();
    expect(screen.getByText("Active", { exact: true })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Send launch brief", level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("live-countdown")).toHaveTextContent(
      "Countdown for Send launch brief",
    );
    expect(screen.getByText("Ready")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Adjust schedule", level: 2 }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Mark done" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Snooze reminder" }),
    ).toHaveAttribute("data-variant", "secondary");
    expect(screen.getByRole("button", { name: "Reschedule" })).toHaveAttribute(
      "data-variant",
      "secondary",
    );
    expect(
      screen.getByRole("button", { name: "Cancel reminder" }),
    ).toHaveAttribute("data-variant", "danger");
    expect(
      screen.queryByLabelText("Reminder progress"),
    ).not.toBeInTheDocument();
  });

  it("hides countdown and actions for completed reminders", () => {
    renderManagement({
      ...activeView,
      status: "completed",
      actions: [],
    });

    expect(screen.getByText("Completed", { exact: true })).toBeInTheDocument();
    expect(screen.queryByTestId("live-countdown")).not.toBeInTheDocument();
    expect(screen.getByText("Inactive")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Mark done" })).toBeNull();
    expect(
      screen.getByText(
        "No further delivery actions are available for this reminder.",
      ),
    ).toBeInTheDocument();
  });

  it("labels canceled reminders with American spelling", () => {
    renderManagement({
      ...activeView,
      status: "cancelled",
      actions: [],
    });

    expect(screen.getByText("Canceled", { exact: true })).toBeInTheDocument();
  });
});
