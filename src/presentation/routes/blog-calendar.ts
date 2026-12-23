import { findCityGuide } from "../features/blog/blog-data.server";
import { cityGuideToIcs } from "../features/blog/city-calendar.server";
import { localeFromPathname } from "../i18n";
import type { Route } from "./+types/blog-calendar";

export function loader({ params, request }: Route.LoaderArgs) {
  const guide = findCityGuide(params.slug);
  if (guide === undefined) {
    return new Response("City calendar not found.", {
      status: 404,
      headers: {
        "Cache-Control": "private, no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  const locale = localeFromPathname(new URL(request.url).pathname);
  const ics = cityGuideToIcs(guide, locale);
  const filename = `${guide.slug}-2027-new-year.ics`;

  return new Response(ics, {
    headers: {
      "Cache-Control": "public, max-age=3600",
      "Content-Disposition": `inline; filename="${filename}"`,
      "Content-Type": "text/calendar; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
