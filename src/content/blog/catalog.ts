import { photosForSlug } from "./city-photos";
import {
  blogCountries,
  blogRegions,
  findBlogCountry,
  findBlogRegion,
  regionsForCountry,
} from "./regions";
import {
  compareTravelWindows,
  findTravelWindow,
  travelWindows,
  type TravelWindowId,
  type TravelWindowMeta,
} from "./travel-windows";
import {
  cityGuideSchema,
  type BlogCountryCode,
  type BlogRegionId,
  type CityGuide,
  type CityGuideDefinition,
} from "./types";

/**
 * City guide modules are registered here. Validated once at module load so
 * invalid content fails fast in CI. Keep south→north order for Japan within
 * each travel window; the index groups primarily by holiday / travel time.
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
] as const satisfies readonly CityGuideDefinition[];

const knownCountryCodes = new Set(blogCountries.map((country) => country.code));

export const cityGuides: readonly CityGuide[] = guideDefinitions.map(
  (guide) => {
    const parsed = cityGuideSchema.parse({
      ...guide,
      photos: photosForSlug(guide.slug),
    });
    if (!knownCountryCodes.has(parsed.countryCode)) {
      throw new Error(
        `Unknown blog country code "${parsed.countryCode}" for ${parsed.slug}`,
      );
    }
    if (findTravelWindow(parsed.travelWindowId) === undefined) {
      throw new Error(
        `Unknown travel window "${parsed.travelWindowId}" for ${parsed.slug}`,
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

function travelWindowOrder(windowId: TravelWindowId): number {
  return findTravelWindow(windowId)?.displayOrder ?? Number.MAX_SAFE_INTEGER;
}

export function compareCityGuides(left: CityGuide, right: CityGuide): number {
  return (
    travelWindowOrder(left.travelWindowId) -
      travelWindowOrder(right.travelWindowId) ||
    countryOrder(left.countryCode) - countryOrder(right.countryCode) ||
    regionOrder(left.regionId) - regionOrder(right.regionId) ||
    left.displayOrder - right.displayOrder ||
    left.slug.localeCompare(right.slug)
  );
}

export interface CityGuideFilters {
  readonly countryCode?: BlogCountryCode;
  readonly regionId?: BlogRegionId;
  readonly travelWindowId?: TravelWindowId;
}

export function listCityGuides(
  filters?: CityGuideFilters,
): readonly CityGuide[] {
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
      if (
        filters?.travelWindowId !== undefined &&
        guide.travelWindowId !== filters.travelWindowId
      ) {
        return false;
      }
      return true;
    })
    .slice()
    .sort(compareCityGuides);
}

export interface TravelWindowGuideGroup {
  readonly window: TravelWindowMeta;
  readonly guides: readonly CityGuide[];
}

/**
 * Primary index structure: every known travel window in chronological order,
 * with matching city guides nested underneath (empty groups stay visible so
 * upcoming seasonal milestones remain part of the timeline).
 */
export function groupCityGuidesByTravelWindow(
  filters?: Omit<CityGuideFilters, "travelWindowId">,
): readonly TravelWindowGuideGroup[] {
  const guides = listCityGuides(filters);
  return travelWindows
    .slice()
    .sort(compareTravelWindows)
    .map((window) => ({
      window,
      guides: guides.filter((guide) => guide.travelWindowId === window.id),
    }));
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
  findTravelWindow,
  regionsForCountry,
  travelWindows,
};
