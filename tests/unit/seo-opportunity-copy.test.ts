import { describe, expect, it } from "vitest";

import { getCapabilityFaqs } from "../../src/content/capability-faqs.server";
import { englishCapabilityContent } from "../../src/content/en";
import { chineseCapabilityContent } from "../../src/content/zh-CN";

describe("high-impression SEO opportunity copy", () => {
  it("targets reminder website and reminders website on the online page", () => {
    const online = englishCapabilityContent.online;
    expect(online.title.toLowerCase()).toContain("reminder website");
    expect(online.title.toLowerCase()).toContain("free");
    expect(online.title.toLowerCase()).toContain("online");
    expect(online.heading.toLowerCase()).toContain("reminder website");
    expect(online.heading.toLowerCase()).toContain("free");
    expect(online.heading.toLowerCase()).toContain("online");
    expect(online.description.toLowerCase()).toContain("reminder website");
    expect(online.description.toLowerCase()).toContain("online reminders");
    expect(online.lede.toLowerCase()).toContain("reminders website");

    const faqs = getCapabilityFaqs("online", "en");
    expect(faqs.length).toBeGreaterThan(0);
    expect(
      faqs.some((faq) =>
        faq.question.toLowerCase().includes("reminder website"),
      ),
    ).toBe(true);
  });

  it("targets recurring reminder on the recurring page", () => {
    const recurring = englishCapabilityContent.recurring;
    expect(recurring.title.toLowerCase()).toContain("recurring reminder");
    expect(recurring.title.toLowerCase()).toContain("free");
    expect(recurring.heading.toLowerCase()).toContain("recurring reminder");
    expect(recurring.description.toLowerCase()).toContain("recurring reminder");
    expect(getCapabilityFaqs("recurring", "en").length).toBeGreaterThan(0);
  });

  it("targets email reminder and free email reminders on the email page", () => {
    const email = englishCapabilityContent.email;
    expect(email.title.toLowerCase()).toContain("free email reminders");
    expect(email.heading.toLowerCase()).toContain("free email reminders");
    expect(email.description.toLowerCase()).toContain("free email reminders");
    expect(getCapabilityFaqs("email", "en").length).toBeGreaterThan(0);
  });

  it("targets meeting reminder on the meeting page", () => {
    const meeting = englishCapabilityContent.meeting;
    expect(meeting.title.toLowerCase()).toContain("meeting reminder");
    expect(meeting.title.toLowerCase()).toContain("free");
    expect(meeting.heading.toLowerCase()).toContain("meeting reminder");
    expect(meeting.description.toLowerCase()).toContain("meeting reminder");
    expect(getCapabilityFaqs("meeting", "en").length).toBeGreaterThan(0);
  });

  it("keeps Chinese capability titles unique after SEO sharpening", () => {
    const titles = Object.values(chineseCapabilityContent).map(
      (record) => record.title,
    );
    expect(new Set(titles).size).toBe(titles.length);
  });
});
