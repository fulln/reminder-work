import { describe, expect, it } from "vitest";

import { action, loader } from "../../src/presentation/routes/capabilities";

function captureThrown(run: () => unknown): unknown {
  try {
    run();
  } catch (error) {
    return error;
  }
  return null;
}

describe("capability route", () => {
  it("returns a 404 response for an unknown capability page", () => {
    const error = captureThrown(() =>
      loader({
        params: { capability: "unknown-reminder" },
        request: new Request("https://reminders.work/unknown-reminder"),
      } as never),
    );

    expect(error).toBeInstanceOf(Response);
    expect((error as Response).status).toBe(404);
  });

  it("rejects posts to an unknown capability page before reading services", async () => {
    await expect(
      action({
        params: { capability: "unknown-reminder" },
        request: new Request("https://reminders.work/unknown-reminder", {
          method: "POST",
        }),
      } as never),
    ).rejects.toMatchObject({ status: 404 });
  });
});
