import {
  findCityGuide,
  relatedCityGuides,
} from "../features/blog/blog-data.server";
import { blogUiCopy } from "../../content/blog/ui-copy";
import { BlogArticlePage } from "../features/blog/BlogArticlePage";
import { blogArticleMeta } from "../features/blog/blog-seo";
import { localeFromPathname } from "../i18n";
import type { Route } from "./+types/blog-article";

export function loader({ params, request }: Route.LoaderArgs) {
  const guide = findCityGuide(params.slug);
  if (guide === undefined) {
    // React Router converts thrown responses into route-aware HTTP statuses.
    // eslint-disable-next-line @typescript-eslint/only-throw-error
    throw new Response("Not Found", { status: 404, statusText: "Not Found" });
  }
  const locale = localeFromPathname(new URL(request.url).pathname);
  return {
    locale,
    copy: blogUiCopy[locale],
    guide,
    related: relatedCityGuides(guide),
  };
}

export const meta: Route.MetaFunction = ({ loaderData }) => {
  return blogArticleMeta(loaderData.locale, loaderData.guide);
};

export default function BlogArticleRoute({ loaderData }: Route.ComponentProps) {
  return (
    <BlogArticlePage
      locale={loaderData.locale}
      copy={loaderData.copy}
      guide={loaderData.guide}
      related={loaderData.related}
    />
  );
}
