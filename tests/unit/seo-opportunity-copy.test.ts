import { describe, expect, it } from "vitest";

import { englishCapabilityContent } from "../../src/content/en";
import { chineseCapabilityContent } from "../../src/content/zh-CN";

describe("high-impression SEO opportunity copy", () => {
  it("targets reminder website and reminders website on the online page", () => {
    const online = englishCapabilityContent.online;
    expect(online.title.toLowerCase()).toContain("reminder website");
    expect(online.heading.toLowerCase()).toContain("reminder website");
    expect(online.description.toLowerCase()).toContain("reminder website");
    expect(online.lede.toLowerCase()).toContain("reminder website");
  });

  it("targets recurring reminder on the recurring page", () => {
    const recurring = englishCapabilityContent.recurring;
    expect(recurring.title.toLowerCase()).toContain("recurring reminder");
    expect(recurring.heading.toLowerCase()).toContain("recurring reminder");
    expect(recurring.description.toLowerCase()).toContain("recurring reminder");
  });

  it("targets email reminder and free email reminders on the email page", () => {
    const email = englishCapabilityContent.email;
    expect(email.title.toLowerCase()).toContain("free email reminders");
    expect(email.heading.toLowerCase()).toContain("free email reminders");
    expect(email.description.toLowerCase()).toContain("free email reminders");
  });

  it("targets meeting reminder on the meeting page", () => {
    const meeting = englishCapabilityContent.meeting;
    expect(meeting.title.toLowerCase()).toContain("meeting reminder");
    expect(meeting.heading.toLowerCase()).toContain("meeting reminder");
    expect(meeting.description.toLowerCase()).toContain("meeting reminder");
  });

  it("keeps Chinese capability titles unique after SEO sharpening", () => {
    const titles = Object.values(chineseCapabilityContent).map(
      (record) => record.title,
    );
    expect(new Set(titles).size).toBe(titles.length);
  });
});
