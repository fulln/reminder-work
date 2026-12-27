import { getCapabilityFaqs } from "../../content/capability-faqs.server";
import { findCapabilityPreset } from "../../content/capability-presets";
import type { CapabilityLocale } from "../../content/capability-presets";
import { CapabilityPage } from "../features/capability-page/CapabilityPage";
import { getOnlineLoopCopy } from "../features/online-loop-reminder/loop-copy.server";
import { handleComposerAction } from "../features/reminder-composer/composer-action.server";
import { bilingualMeta } from "../i18n";
import { applicationServicesContext } from "../server-context";
import type { Route } from "./+types/capabilities";

const siteOrigin = "https://reminders.work";

export function loader({ params, request }: Route.LoaderArgs) {
  const preset = findCapabilityPreset(params.capability);
  if (preset === undefined) {
    // React Router converts thrown responses into route-aware HTTP statuses.
    // eslint-disable-next-line @typescript-eslint/only-throw-error
    throw new Response("Not Found", { status: 404, statusText: "Not Found" });
  }
  const locale: CapabilityLocale = new URL(request.url).pathname.startsWith(
    "/zh/",
  )
    ? "zh-CN"
    : "en";
  return {
    preset,
    locale,
    faqs: getCapabilityFaqs(preset.id, locale),
    loopCopy: preset.id === "online" ? getOnlineLoopCopy(locale) : undefined,
  };
}

export async function action({ params, request, context }: Route.ActionArgs) {
  if (findCapabilityPreset(params.capability) === undefined) {
    // React Router converts thrown responses into route-aware HTTP statuses.
    // eslint-disable-next-line @typescript-eslint/only-throw-error
    throw new Response("Not Found", { status: 404, statusText: "Not Found" });
  }
  return handleComposerAction(
    await request.formData(),
    context.get(applicationServicesContext),
  );
}

export const meta: Route.MetaFunction = ({ loaderData }) => {
  const { preset, locale, faqs } = loaderData;
  const englishPath = `/${preset.slug}`;
  const chinesePath = `/zh/${preset.slug}`;
  const content = preset.content[locale];
  const canonicalUrl = `${siteOrigin}${locale === "zh-CN" ? chinesePath : englishPath}`;

  return [
    ...bilingualMeta({
      locale,
      title: {
        en: preset.content.en.title,
        "zh-CN": preset.content["zh-CN"].title,
      },
      description: {
        en: preset.content.en.description,
        "zh-CN": preset.content["zh-CN"].description,
      },
      englishPath,
      chinesePath,
    }),
    {
      "script:ld+json": [
        {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Reminders.work",
          applicationCategory: "ProductivityApplication",
          operatingSystem: "Web",
          url: canonicalUrl,
          description: content.description,
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        },
      ],
    },
  ];
};

export default function CapabilityRoute({
  loaderData,
  actionData,
}: Route.ComponentProps) {
  return (
    <CapabilityPage
      preset={loaderData.preset}
      locale={loaderData.locale}
      faqs={loaderData.faqs}
      loopCopy={loaderData.loopCopy}
      actionData={actionData ?? undefined}
    />
  );
}
