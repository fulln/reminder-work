import { findCapabilityPreset } from "../../content/capability-presets";
import type { CapabilityLocale } from "../../content/capability-presets";
import { CapabilityPage } from "../features/capability-page/CapabilityPage";
import { handleComposerAction } from "../features/reminder-composer/composer-action.server";
import { applicationServicesContext } from "../server-context";
import type { Route } from "./+types/capabilities";
import { bilingualMeta } from "../i18n";

export function loader({ params, request }: Route.LoaderArgs) {
  const preset = findCapabilityPreset(params.capability);
  if (preset === undefined) throw new Error("CAPABILITY_NOT_FOUND");
  const locale: CapabilityLocale = new URL(request.url).pathname.startsWith(
    "/zh/",
  )
    ? "zh-CN"
    : "en";
  return { preset, locale };
}

export async function action({ params, request, context }: Route.ActionArgs) {
  if (findCapabilityPreset(params.capability) === undefined)
    throw new Error("CAPABILITY_NOT_FOUND");
  return handleComposerAction(
    await request.formData(),
    context.get(applicationServicesContext),
  );
}

export const meta: Route.MetaFunction = ({ loaderData }) => {
  const { preset, locale } = loaderData;
  return bilingualMeta({
    locale,
    title: {
      en: preset.content.en.title,
      "zh-CN": preset.content["zh-CN"].title,
    },
    description: {
      en: preset.content.en.description,
      "zh-CN": preset.content["zh-CN"].description,
    },
    englishPath: `/${preset.slug}`,
    chinesePath: `/zh/${preset.slug}`,
  });
};

export default function CapabilityRoute({
  loaderData,
  actionData,
}: Route.ComponentProps) {
  return (
    <CapabilityPage
      preset={loaderData.preset}
      locale={loaderData.locale}
      actionData={actionData ?? undefined}
    />
  );
}
