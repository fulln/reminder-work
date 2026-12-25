import { useState } from "react";
import { Form, useNavigation } from "react-router";

import { SiteHeader } from "../ui/SiteHeader";
import { TurnstileField } from "../features/reminder-composer/TurnstileField";
import { getContactContent } from "../features/information/contact-content.server";
import { applicationServicesContext } from "../server-context";
import infoStyles from "../features/information/InformationPage.module.css";
import feedbackStyles from "../features/feedback/FeedbackForm.module.css";
import type { Route } from "./+types/contact";
import { bilingualMeta, localeFromPathname } from "../i18n";

export const meta: Route.MetaFunction = ({ location }) =>
  bilingualMeta({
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

export function loader({ request, context }: Route.LoaderArgs) {
  const services = context.get(applicationServicesContext);
  const locale = localeFromPathname(new URL(request.url).pathname);
  return {
    locale,
    content: getContactContent(locale),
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
  const isSubmitting = navigationState.state === "submitting";
  const [submittedAgain, setSubmittedAgain] = useState(false);

  const { locale, content } = loaderData;
  const isZh = locale === "zh-CN";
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
        <p className="eyebrow">{content.eyebrow}</p>
        <h1>{content.heading}</h1>
        <p>{content.intro}</p>

        <section
          className={feedbackStyles.feedbackSection}
          aria-labelledby="feedback-form-title"
        >
          <h2 id="feedback-form-title" className={feedbackStyles.feedbackTitle}>
            {content.formTitle}
          </h2>
          <p className={feedbackStyles.feedbackDesc}>{content.formDesc}</p>

          {showSuccess ? (
            <div className={feedbackStyles.successCard} role="status">
              <h3 className={feedbackStyles.successTitle}>
                {content.successTitle}
              </h3>
              <p className={feedbackStyles.successDesc}>
                {isZh
                  ? content.successDesc
                  : `${actionData.message} ${content.successDesc}`}
              </p>
              <button
                type="button"
                className={feedbackStyles.resetBtn}
                onClick={() => {
                  setSubmittedAgain(true);
                }}
              >
                {content.sendAnother}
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
                  {content.categoryLabel}
                </label>
                <select
                  id="category"
                  name="category"
                  className={feedbackStyles.select}
                  defaultValue="Feature Request"
                >
                  {content.categories.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className={feedbackStyles.fieldGroup}>
                <label htmlFor="senderEmail" className={feedbackStyles.label}>
                  {content.emailLabel}
                  <span className={feedbackStyles.optional}>
                    {content.emailOptional}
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
                  {content.messageLabel}
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  maxLength={3000}
                  placeholder={content.messagePlaceholder}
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
                {isSubmitting ? content.submitting : content.submit}
              </button>
            </Form>
          )}
        </section>

        <h2>{content.otherHeading}</h2>
        <p>
          {content.otherPrefix}
          <a href="mailto:support@reminders.work">support@reminders.work</a>
          {content.otherSuffix}
        </p>
      </article>
    </main>
  );
}
