import { describe, expect, it } from "vitest";

import { deliveryChannels } from "../../src/domain/reminder/delivery-plan";

describe("deliveryChannels", () => {
  it("maps delivery modes to countdown channels", () => {
    expect(deliveryChannels("email")).toEqual(["email"]);
    expect(deliveryChannels("web_push")).toEqual(["web_push"]);
    expect(deliveryChannels("web_push_email_fallback")).toEqual([
      "web_push",
      "email",
    ]);
  });
});
