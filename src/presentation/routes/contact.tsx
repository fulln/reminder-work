import { useState } from "react";
import { Form, useLocation, useNavigation } from "react-router";

import { SiteHeader } from "../ui/SiteHeader";
import { TurnstileField } from "../features/reminder-composer/TurnstileField";
import { applicationServicesContext } from "../server-context";
import infoStyles from "../features/information/InformationPage.module.css";
import feedbackStyles from "../features/feedback/FeedbackForm.module.css";
import type { Route } from "./+types/contact";
import { bilingualMeta, localeFromPathname } from "../i18n";

export const meta: Route.MetaFunction = ({ location }) => {
  return bilingualMeta({
    locale: localeFromPathname(location.pathname),
    title: {
      en: "Contact & Feedback — Reminders.work",
      "zh-CN": "联系与反馈 — Reminders.work",
    },
    description: {
      en: "Send feedback, report bugs, or contact Reminders.work about support and privacy.",
      "zh-CN": "提交产品建议、缺陷反馈或联系 Reminders.work 客服团队。",
    },
    englishPath: "/contact",
    chinesePath: "/zh/contact",
  });
};

export function loader({ context }: Route.LoaderArgs) {
  const services = context.get(applicationServicesContext);
  return {
    turnstileSiteKey: services.turnstileSiteKey,
    useLocalTurnstileBypass: services.showLocalVerificationPreview,
  };
}

export type FeedbackActionData =
  | { readonly ok: true; readonly message: string }
  | { readonly ok: false; readonly error: string };

export async function action({
  request,
  context,
}: Route.ActionArgs): Promise<FeedbackActionData> {
  const form = await request.formData();
  const services = context.get(applicationServicesContext);
  const isZh = localeFromPathname(new URL(request.url).pathname) === "zh-CN";

  const stringValue = (name: string): string => {
    const value = form.get(name);
    return typeof value === "string" ? value.trim() : "";
  };
  const senderEmail = stringValue("senderEmail");
  const categoryValue = stringValue("category");
  const category = categoryValue === "" ? "General Feedback" : categoryValue;
  const message = stringValue("message");
  const turnstileTokenValue = stringValue("cf-turnstile-response");

  if (!message) {
    return {
      ok: false,
      error: isZh ? "请输入反馈内容。" : "Please enter your feedback message.",
    };
  }

  if (senderEmail !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
    return {
      ok: false,
      error: isZh
        ? "如需回复，请填写有效的电子邮箱地址。"
        : "Please provide a valid email address if you want a response.",
    };
  }

  const result = await services.sendFeedback({
    senderEmail: senderEmail === "" ? undefined : senderEmail,
    category,
    message,
    turnstileToken:
      turnstileTokenValue === "" ? undefined : turnstileTokenValue,
    userAgent: request.headers.get("User-Agent") ?? undefined,
  });

  if (!result.ok) {
    return { ok: false, error: result.error.form ?? result.error.code };
  }

  return {
    ok: true,
    message: result.data.message,
  };
}

export default function ContactRoute({
  loaderData,
  actionData,
}: Route.ComponentProps) {
  const navigationState = useNavigation();
  const location = useLocation();
  const isSubmitting = navigationState.state === "submitting";
  const [submittedAgain, setSubmittedAgain] = useState(false);

  const isZh = localeFromPathname(location.pathname) === "zh-CN";
  const locale = isZh ? "zh-CN" : "en";

  const showSuccess = actionData?.ok === true && !submittedAgain;

  return (
    <main id="main-content" className={infoStyles.shell}>
      <SiteHeader
        locale={locale}
        utilityLink={{
          href: isZh ? "/contact" : "/zh/contact",
          label: isZh ? "English" : "中文",
          hrefLang: isZh ? "en" : "zh-CN",
        }}
      />
      <article className={infoStyles.article}>
        <p className="eyebrow">{isZh ? "与我们联系" : "Get in touch"}</p>
        <h1>{isZh ? "联系与反馈" : "Contact & Feedback"}</h1>
        <p>
          {isZh
            ? "非常感谢您的宝贵建议！无论您发现了 Bug、有新功能想法，还是需要帮助，都可以在下方直接留言。"
            : "We appreciate your thoughts! Whether you found a bug, have an idea for a feature, or need support, share it directly below."}
        </p>

        <section
          className={feedbackStyles.feedbackSection}
          aria-labelledby="feedback-form-title"
        >
          <h2 id="feedback-form-title" className={feedbackStyles.feedbackTitle}>
            {isZh ? "发送消息或产品建议" : "Send a message or feedback"}
          </h2>
          <p className={feedbackStyles.feedbackDesc}>
            {isZh
              ? "您的消息将直接发送给网站开发者与维护团队。"
              : "Your message will be sent directly to the site developer/maintainer."}
          </p>

          {showSuccess ? (
            <div className={feedbackStyles.successCard} role="status">
              <h3 className={feedbackStyles.successTitle}>
                {isZh ? "反馈已送达" : "Feedback sent"}
              </h3>
              <p className={feedbackStyles.successDesc}>
                {isZh
                  ? "感谢您的反馈！我们会认真阅读并跟进每一条留言。"
                  : `${actionData.message} We read every piece of feedback carefully.`}
              </p>
              <button
                type="button"
                className={feedbackStyles.resetBtn}
                onClick={() => {
                  setSubmittedAgain(true);
                }}
              >
                {isZh ? "再发一条消息" : "Send another message"}
              </button>
            </div>
          ) : (
            <Form method="post" className={feedbackStyles.form}>
              {actionData?.ok === false && (
                <div className={feedbackStyles.errorBanner} role="alert">
                  {actionData.error}
                </div>
              )}

              <div className={feedbackStyles.fieldGroup}>
                <label htmlFor="category" className={feedbackStyles.label}>
                  {isZh ? "反馈分类 / 主题" : "Topic / Category"}
                </label>
                <select
                  id="category"
                  name="category"
                  className={feedbackStyles.select}
                  defaultValue="Feature Request"
                >
                  <option value="Feature Request">
                    {isZh ? "功能建议 / 需求" : "Feature request / suggestion"}
                  </option>
                  <option value="Bug Report">
                    {isZh ? "缺陷报告 / 故障" : "Bug report / issue"}
                  </option>
                  <option value="General Feedback">
                    {isZh ? "常规体验反馈" : "General feedback"}
                  </option>
                  <option value="Support / Help">
                    {isZh ? "支持与使用咨询" : "Support inquiry"}
                  </option>
                  <option value="Privacy / Abuse">
                    {isZh ? "隐私或滥用举报" : "Privacy or abuse"}
                  </option>
                </select>
              </div>

              <div className={feedbackStyles.fieldGroup}>
                <label htmlFor="senderEmail" className={feedbackStyles.label}>
                  {isZh ? "您的电子邮箱" : "Your Email"}
                  <span className={feedbackStyles.optional}>
                    {isZh
                      ? "（选填，若希望收到回信请填写）"
                      : "(optional, if you’d like a reply)"}
                  </span>
                </label>
                <input
                  id="senderEmail"
                  name="senderEmail"
                  type="email"
                  placeholder="yourname@example.com"
                  className={feedbackStyles.input}
                  autoComplete="email"
                />
              </div>

              <div className={feedbackStyles.fieldGroup}>
                <label htmlFor="message" className={feedbackStyles.label}>
                  {isZh ? "留言详情 / 内容" : "Message / Details"}
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  maxLength={3000}
                  placeholder={
                    isZh
                      ? "请详细描述您遇到的问题、期望的新功能或您的任何想法……"
                      : "Tell us what happened, what feature you'd love to see, or any thoughts you have..."
                  }
                  className={feedbackStyles.textarea}
                />
              </div>

              <TurnstileField
                siteKey={loaderData.turnstileSiteKey}
                useLocalBypass={loaderData.useLocalTurnstileBypass}
                step={3}
                locale={locale}
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className={feedbackStyles.submitBtn}
              >
                {isSubmitting
                  ? isZh
                    ? "正在提交…"
                    : "Sending..."
                  : isZh
                    ? "提交反馈"
                    : "Submit Feedback"}
              </button>
            </Form>
          )}
        </section>

        <h2>{isZh ? "其他联系方式" : "Other contact methods"}</h2>
        <p>
          {isZh
            ? "您也可以直接发送邮件至 "
            : "You can also email us directly at "}
          <a href="mailto:support@reminders.work">support@reminders.work</a>
          {isZh ? "。" : "."}
        </p>
      </article>
    </main>
  );
}
