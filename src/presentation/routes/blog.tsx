import {
  blogCountries,
  blogRegions,
  groupCityGuidesByTravelWindow,
  listCityGuides,
} from "../features/blog/blog-data.server";
import { blogUiCopy, formatGuideCount } from "../../content/blog/ui-copy";
import type { BlogCountryCode, BlogRegionId } from "../../content/blog/types";
import { BlogIndexPage } from "../features/blog/BlogIndexPage";
import { blogIndexMeta } from "../features/blog/blog-seo";
import { localeFromPathname } from "../i18n";
import type { Route } from "./+types/blog";

function parseCountry(value: string | null): BlogCountryCode | undefined {
  if (value === null) return undefined;
  return blogCountries.some((country) => country.code === value)
    ? value
    : undefined;
}

function parseRegion(
  value: string | null,
  countryCode: BlogCountryCode | undefined,
): BlogRegionId | undefined {
  if (value === null) return undefined;
  const region = blogRegions.find((entry) => entry.id === value);
  if (region === undefined) return undefined;
  if (countryCode !== undefined && region.countryCode !== countryCode) {
    return undefined;
  }
  return region.id;
}

export function loader({ request }: Route.LoaderArgs) {
  const locale = localeFromPathname(new URL(request.url).pathname);
  const url = new URL(request.url);
  const countryCode = parseCountry(url.searchParams.get("country"));
  const regionId = parseRegion(url.searchParams.get("region"), countryCode);
  const filters = { countryCode, regionId };
  const guides = listCityGuides(filters);
  const windowGroups = groupCityGuidesByTravelWindow(filters);
  return {
    locale,
    copy: blogUiCopy[locale],
    guideCountLabel: formatGuideCount(locale, guides.length),
    windowGroups,
    countryCode,
    regionId,
  };
}

export const meta: Route.MetaFunction = ({ loaderData }) => {
  return blogIndexMeta(loaderData.locale);
};

export default function BlogIndexRoute({ loaderData }: Route.ComponentProps) {
  return (
    <BlogIndexPage
      locale={loaderData.locale}
      copy={loaderData.copy}
      guideCountLabel={loaderData.guideCountLabel}
      windowGroups={loaderData.windowGroups}
      countryCode={loaderData.countryCode}
      regionId={loaderData.regionId}
    />
  );
}
