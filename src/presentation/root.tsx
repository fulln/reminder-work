import {
  data,
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
  useRouteLoaderData,
} from "react-router";

import type { Route } from "./+types/root";
import {
  createAuthSessionCookie,
  readAuthSessionToken,
} from "./auth-session.server";
import { applicationServicesContext } from "./server-context";
import { AdSenseHead } from "./AdSenseHead";
import { AdSenseLoader } from "./AdSenseLoader";
import {
  GoogleAnalyticsHead,
  GoogleAnalyticsLoader,
} from "./GoogleAnalyticsLoader";
import { SiteFooter } from "./ui/SiteFooter";
import { BrandLogo } from "./ui/BrandLogo";
import { localeFromPathname } from "./i18n";
import "../styles/fonts.css";
import "../styles/tokens.css";
import "../styles/reset.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  {
    rel: "icon",
    href: "/icons/icon-32.png",
    type: "image/png",
    sizes: "32x32",
  },
  {
    rel: "apple-touch-icon",
    href: "/icons/apple-touch-icon.png",
    sizes: "180x180",
  },
  { rel: "manifest", href: "/site.webmanifest" },
];

export async function loader({ request, context }: Route.LoaderArgs) {
  const services = context.get(applicationServicesContext);
  const sessionToken = readAuthSessionToken(request.headers.get("cookie"));
  const session =
    sessionToken === null
      ? null
      : await services.auth.validateSession(sessionToken).catch(() => null);
  const destinationResult =
    session === null
      ? null
      : await services
          .listDeliveryDestinations(session.user.id)
          .catch(() => null);
  const loaderData = {
    lang: localeFromPathname(new URL(request.url).pathname),
    user: session?.user ?? null,
    authLoginUrl: services.authLoginUrl,
    turnstileSiteKey: services.turnstileSiteKey,
    vapidPublicKey: services.vapidPublicKey,
    googleAnalyticsId: services.googleAnalyticsId,
    useLocalTurnstileBypass: services.showLocalVerificationPreview,
    deliveryDestinations:
      destinationResult?.ok === true ? destinationResult.data.destinations : [],
  };
  if (sessionToken === null || session === null) {
    return data(loaderData, {
      headers: { "Content-Language": loaderData.lang },
    });
  }

  return data(loaderData, {
    headers: {
      "Cache-Control": "private, no-store",
      "Content-Language": loaderData.lang,
      "Set-Cookie": createAuthSessionCookie({
        sessionToken,
        expiresAt: session.expiresAt,
        secure: services.secureAuthCookie,
      }),
    },
  });
}

export function Layout({ children }: { children: React.ReactNode }) {
  const rootData = useRouteLoaderData<typeof loader>("root");
  const location = useLocation();
  return (
    <html lang={rootData?.lang ?? "en"}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2f5bff" />
        <AdSenseHead />
        <GoogleAnalyticsHead
          measurementId={rootData?.googleAnalyticsId}
          pathname={location.pathname}
        />
        <Meta />
        <Links />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          {rootData?.lang === "zh-CN" ? "跳转至主要内容" : "Skip to content"}
        </a>
        {children}
        <SiteFooter />
        <AdSenseLoader pathname={location.pathname} />
        <GoogleAnalyticsLoader
          measurementId={rootData?.googleAnalyticsId}
          pathname={location.pathname}
        />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const location = useLocation();
  const isZh = localeFromPathname(location.pathname) === "zh-CN";
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <main id="main-content" className="error-page">
      <a
        className="error-page-brand"
        href={isZh ? "/zh" : "/"}
        aria-label={isZh ? "Reminders.work 首页" : "Reminders.work home"}
      >
        <BrandLogo />
      </a>
      <p className="eyebrow">Reminders.work</p>
      <h1>
        {notFound
          ? isZh
            ? "找不到此页面"
            : "This page could not be found"
          : isZh
            ? "出现了一些问题"
            : "Something went wrong"}
      </h1>
      <p>
        {notFound
          ? isZh
            ? "请检查网址，或返回提醒创建页面。"
            : "Check the address or return to the reminder creator."
          : isZh
            ? "您的提醒内容没有丢失，请重试。"
            : "Your reminder details were not lost. Please try again."}
      </p>
      <a href={isZh ? "/zh" : "/"}>{isZh ? "创建提醒" : "Create a reminder"}</a>
    </main>
  );
}
