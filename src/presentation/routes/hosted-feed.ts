import { applicationServicesContext } from "../server-context";
import type { Route } from "./+types/hosted-feed";

export async function loader({ params, context }: Route.LoaderArgs) {
  const rawId = params.id;
  const feedId = rawId.endsWith(".ics") ? rawId.slice(0, -4) : rawId;
  const calendar = await context
    .get(applicationServicesContext)
    .getHostedIcsFeed(feedId);

  if (calendar === null) {
    return new Response(
      "This calendar subscription feed is invalid or expired.",
      {
        status: 404,
        headers: {
          "Cache-Control": "private, no-store",
          "X-Robots-Tag": "noindex, nofollow",
        },
      },
    );
  }

  return new Response(calendar, {
    headers: {
      "Cache-Control": "public, max-age=300",
      "Content-Disposition": 'inline; filename="calendar.ics"',
      "Content-Type": "text/calendar; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
