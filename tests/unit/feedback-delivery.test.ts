import { RouterContextProvider } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { CloudflareEmailServiceAdapter } from "../../src/infrastructure/cloudflare/email/email-service-adapter";
import { action as contactAction } from "../../src/presentation/routes/contact";
import {
  applicationServicesContext,
  type ApplicationServices,
} from "../../src/presentation/server-context";

describe("Feedback Email Delivery", () => {
  it("formats and sends feedback email correctly via SendEmail binding", async () => {
    let sentEmail: unknown = null;
    const mockBinding = {
      send: vi.fn((params: unknown) => {
        sentEmail = params;
        return Promise.resolve();
      }),
    };

    const adapter = new CloudflareEmailServiceAdapter(
      mockBinding as unknown as SendEmail,
      "reminders@reminders.work",
    );

    await adapter.sendFeedback({
      to: "admin@reminders.work",
      senderEmail: "user@example.com",
      category: "Feature Request",
      message: "Please add dark mode & Telegram alerts!",
      submittedAt: "2026-08-18T07:20:00.000Z",
      userAgent: "Mozilla/5.0 Test",
    });

    expect(mockBinding.send).toHaveBeenCalledTimes(1);
    expect(sentEmail).toMatchObject({
      from: {
        email: "reminders@reminders.work",
        name: "Reminders.work Feedback",
      },
      to: ["admin@reminders.work"],
      subject:
        "[Feedback] Feature Request: Please add dark mode & Telegram alerts!",
    });
    const emailObj = sentEmail as { text: string; html: string };
    expect(emailObj.text).toContain("From: user@example.com");
    expect(emailObj.text).toContain("Category: Feature Request");
    expect(emailObj.text).toContain("Please add dark mode & Telegram alerts!");
    expect(emailObj.html).toContain("user@example.com");
    expect(emailObj.html).toContain(
      "Please add dark mode &amp; Telegram alerts!",
    );
  });

  it("handles anonymous sender gracefully in feedback email", async () => {
    let sentEmail: unknown = null;
    const mockBinding = {
      send: vi.fn((params: unknown) => {
        sentEmail = params;
        return Promise.resolve();
      }),
    };

    const adapter = new CloudflareEmailServiceAdapter(
      mockBinding as unknown as SendEmail,
      "reminders@reminders.work",
    );

    await adapter.sendFeedback({
      to: "support@reminders.work",
      category: "General Feedback",
      message: "Great minimalist design!",
      submittedAt: "2026-08-18T07:20:00.000Z",
    });

    const emailObj = sentEmail as { text: string; html: string };
    expect(emailObj.text).toContain("From: Anonymous visitor");
  });
});

describe("Contact route action", () => {
  it("rejects empty message", async () => {
    const formData = new FormData();
    formData.append("message", "   ");

    const request = new Request("https://reminders.work/contact", {
      method: "POST",
      body: formData,
    });

    const mockServices = {
      sendFeedback: vi.fn(),
    } as unknown as ApplicationServices;

    const context = new RouterContextProvider();
    context.set(applicationServicesContext, mockServices);

    const result = await contactAction({
      request,
      context,
      params: {},
    } as never);

    expect(result).toEqual({
      ok: false,
      error: "Please enter your feedback message.",
    });
    expect(mockServices.sendFeedback).not.toHaveBeenCalled();
  });

  it("returns localized validation on the Chinese route", async () => {
    const formData = new FormData();
    formData.append("message", "   ");
    const request = new Request("https://reminders.work/zh/contact", {
      method: "POST",
      body: formData,
    });
    const mockServices = {
      sendFeedback: vi.fn(),
    } as unknown as ApplicationServices;
    const context = new RouterContextProvider();
    context.set(applicationServicesContext, mockServices);

    const result = await contactAction({
      request,
      context,
      params: {},
    } as never);

    expect(result).toEqual({ ok: false, error: "请输入反馈内容。" });
    expect(mockServices.sendFeedback).not.toHaveBeenCalled();
  });

  it("rejects invalid sender email format", async () => {
    const formData = new FormData();
    formData.append("message", "Test feedback message");
    formData.append("senderEmail", "invalid-email-format");

    const request = new Request("https://reminders.work/contact", {
      method: "POST",
      body: formData,
    });

    const mockServices = {
      sendFeedback: vi.fn(),
    } as unknown as ApplicationServices;

    const context = new RouterContextProvider();
    context.set(applicationServicesContext, mockServices);

    const result = await contactAction({
      request,
      context,
      params: {},
    } as never);

    expect(result).toEqual({
      ok: false,
      error: "Please provide a valid email address if you want a response.",
    });
  });

  it("successfully passes valid feedback to services", async () => {
    const formData = new FormData();
    formData.append("message", "Awesome app!");
    formData.append("category", "General Feedback");
    formData.append("senderEmail", "happy@user.com");
    formData.append("cf-turnstile-response", "turnstile-pass");

    const request = new Request("https://reminders.work/contact", {
      method: "POST",
      body: formData,
    });

    const mockServices = {
      sendFeedback: vi.fn().mockResolvedValue({
        ok: true,
        requestId: "req-123",
        data: { message: "Thank you for your feedback! It has been received." },
      }),
    } as unknown as ApplicationServices;

    const context = new RouterContextProvider();
    context.set(applicationServicesContext, mockServices);

    const result = await contactAction({
      request,
      context,
      params: {},
    } as never);

    expect(mockServices.sendFeedback).toHaveBeenCalledWith({
      senderEmail: "happy@user.com",
      category: "General Feedback",
      message: "Awesome app!",
      turnstileToken: "turnstile-pass",
      userAgent: undefined,
    });
    expect(result).toEqual({
      ok: true,
      message: "Thank you for your feedback! It has been received.",
    });
  });
});
