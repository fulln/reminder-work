import { describe, expect, it } from "vitest";

import {
  composerErrorSummaryDetail,
  shouldShowComposerErrorSummary,
  unmappedComposerFieldErrors,
  visibleComposerFieldErrors,
} from "../../src/presentation/features/reminder-composer/composer-validation-ui";

describe("composer validation UI helpers", () => {
  it("hides cleared fields and resolved push subscription errors", () => {
    expect(
      visibleComposerFieldErrors(
        {
          title: ["Enter what you want to remember."],
          pushSubscription: ["Enable browser notifications on this device."],
          localDate: ["Choose a valid date."],
        },
        {
          clearedFields: new Set(["title"]),
          pushReady: true,
        },
      ),
    ).toEqual({
      localDate: ["Choose a valid date."],
    });
  });

  it("never shows the summary banner without visible field or form errors", () => {
    expect(
      shouldShowComposerErrorSummary({
        stage: "input-error",
        visibleFieldErrors: {},
        serverFieldCount: 1,
      }),
    ).toBe(false);

    expect(
      shouldShowComposerErrorSummary({
        stage: "input-error",
        visibleFieldErrors: {
          pushSubscription: ["Enable browser notifications on this device."],
        },
        serverFieldCount: 1,
      }),
    ).toBe(true);

    expect(
      shouldShowComposerErrorSummary({
        stage: "create-error",
        visibleFieldErrors: {},
        formMessage: "The reminder could not be created.",
        serverFieldCount: 0,
      }),
    ).toBe(true);

    expect(
      shouldShowComposerErrorSummary({
        stage: "create-error",
        visibleFieldErrors: {},
        formMessage: "Review the highlighted fields.",
        serverFieldCount: 1,
      }),
    ).toBe(false);
  });

  it("uses concrete form copy when no field is highlighted", () => {
    expect(
      composerErrorSummaryDetail({
        stage: "create-error",
        visibleFieldErrors: {},
        formMessage: "The reminder could not be created.",
        locale: "en",
      }),
    ).toBe("The reminder could not be created.");

    expect(
      composerErrorSummaryDetail({
        stage: "input-error",
        visibleFieldErrors: {
          title: ["Enter what you want to remember."],
        },
        locale: "en",
      }),
    ).toBe("Each highlighted field explains what to change.");
  });

  it("surfaces unmapped field errors for the summary banner", () => {
    expect(
      unmappedComposerFieldErrors({
        title: ["Enter what you want to remember."],
        schemaVersion: ["Unsupported schema."],
      }),
    ).toEqual(["Unsupported schema."]);
  });
});
