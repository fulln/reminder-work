import {
  blogCountries,
  blogRegions,
  findBlogCountry,
  findBlogRegion,
  regionsForCountry,
} from "./regions";
import {
  cityGuideSchema,
  type BlogCountryCode,
  type BlogRegionId,
  type CityGuide,
} from "./types";

/**
 * City guide modules are registered here. Validated once at module load so
 * invalid content fails fast in CI. Keep south→north order for Japan.
 */
import { nahaOkinawaGuide } from "./cities/naha-okinawa";
import { kagoshimaYakushimaGuide } from "./cities/kagoshima-yakushima";
import { fukuokaGuide } from "./cities/fukuoka";
import { hiroshimaGuide } from "./cities/hiroshima";
import { osakaGuide } from "./cities/osaka";
import { kyotoGuide } from "./cities/kyoto";
import { kanazawaShirakawaGoGuide } from "./cities/kanazawa-shirakawa-go";
import { kawaguchikoFujiGuide } from "./cities/kawaguchiko-fuji";
import { tokyoGuide } from "./cities/tokyo";
import { sendaiYamagataGuide } from "./cities/sendai-yamagata";
import { hakodateGuide } from "./cities/hakodate";
import { sapporoOtaruGuide } from "./cities/sapporo-otaru";

const guideDefinitions = [
  nahaOkinawaGuide,
  kagoshimaYakushimaGuide,
  fukuokaGuide,
  hiroshimaGuide,
  osakaGuide,
  kyotoGuide,
  kanazawaShirakawaGoGuide,
  kawaguchikoFujiGuide,
  tokyoGuide,
  sendaiYamagataGuide,
  hakodateGuide,
  sapporoOtaruGuide,
] as const;

const knownCountryCodes = new Set(blogCountries.map((country) => country.code));

export const cityGuides: readonly CityGuide[] = guideDefinitions.map(
  (guide) => {
    const parsed = cityGuideSchema.parse(guide);
    if (!knownCountryCodes.has(parsed.countryCode)) {
      throw new Error(
        `Unknown blog country code "${parsed.countryCode}" for ${parsed.slug}`,
      );
    }
    return parsed;
  },
);

function regionOrder(regionId: BlogRegionId): number {
  return findBlogRegion(regionId)?.displayOrder ?? Number.MAX_SAFE_INTEGER;
}

function countryOrder(countryCode: BlogCountryCode): number {
  return findBlogCountry(countryCode)?.displayOrder ?? Number.MAX_SAFE_INTEGER;
}

export function compareCityGuides(left: CityGuide, right: CityGuide): number {
  return (
    countryOrder(left.countryCode) - countryOrder(right.countryCode) ||
    regionOrder(left.regionId) - regionOrder(right.regionId) ||
    left.displayOrder - right.displayOrder ||
    left.slug.localeCompare(right.slug)
  );
}

export function listCityGuides(filters?: {
  readonly countryCode?: BlogCountryCode;
  readonly regionId?: BlogRegionId;
}): readonly CityGuide[] {
  return cityGuides
    .filter((guide) => {
      if (
        filters?.countryCode !== undefined &&
        guide.countryCode !== filters.countryCode
      ) {
        return false;
      }
      if (
        filters?.regionId !== undefined &&
        guide.regionId !== filters.regionId
      ) {
        return false;
      }
      return true;
    })
    .slice()
    .sort(compareCityGuides);
}

export function findCityGuide(slug: string): CityGuide | undefined {
  return cityGuides.find((guide) => guide.slug === slug);
}

export function relatedCityGuides(guide: CityGuide): readonly CityGuide[] {
  return guide.relatedSlugs
    .map((slug) => findCityGuide(slug))
    .filter((related): related is CityGuide => related !== undefined);
}

export function cityGuidePaths(): readonly {
  readonly englishPath: string;
  readonly chinesePath: string;
}[] {
  return [
    { englishPath: "/blog", chinesePath: "/zh/blog" },
    ...listCityGuides().map((guide) => ({
      englishPath: `/blog/${guide.slug}`,
      chinesePath: `/zh/blog/${guide.slug}`,
    })),
  ];
}

export {
  blogCountries,
  blogRegions,
  findBlogCountry,
  findBlogRegion,
  regionsForCountry,
};
