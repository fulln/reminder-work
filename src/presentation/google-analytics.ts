import { findCapabilityPreset } from "../content/capability-presets";

const measurementIdPattern = /^G-[A-Z0-9]{6,20}$/;
const publicInformationPaths = new Set([
  "/",
  "/zh",
  "/import",
  "/zh/import",
  "/about",
  "/zh/about",
  "/privacy",
  "/zh/privacy",
  "/contact",
  "/zh/contact",
  "/blog",
  "/zh/blog",
]);

export function normalizeGoogleAnalyticsId(
  measurementId: string | null | undefined,
): string | null {
  const normalized = measurementId?.trim().toUpperCase() ?? "";
  return measurementIdPattern.test(normalized) ? normalized : null;
}

function isPublicBlogPath(pathname: string): boolean {
  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] === "blog") {
    return segments.length === 1 || segments.length === 2;
  }
  return (
    segments[0] === "zh" &&
    segments[1] === "blog" &&
    (segments.length === 2 || segments.length === 3)
  );
}

export function shouldTrackWithGoogleAnalytics(pathname: string): boolean {
  const normalizedPath =
    pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  if (publicInformationPaths.has(normalizedPath)) return true;
  if (isPublicBlogPath(normalizedPath)) return true;

  const segments = normalizedPath.split("/").filter(Boolean);
  const capabilitySlug =
    segments.length === 1
      ? segments[0]
      : segments.length === 2 && segments[0] === "zh"
        ? segments[1]
        : undefined;
  return (
    capabilitySlug !== undefined &&
    findCapabilityPreset(capabilitySlug) !== undefined
  );
}
