const canonicalOrigin = "https://reminders.work";
const productionHostnames = new Set(["reminders.work", "www.reminders.work"]);

/**
 * Normalize production hostnames (www/http → https://reminders.work) and strip
 * trailing slashes so each public path has one crawlable URL. Canonical tags
 * already omit trailing slashes; without this redirect, slash variants return
 * 200 and surface as alternate/duplicate URLs in Search Console.
 */
export function canonicalRedirectFor(request: Request): Response | null {
  const url = new URL(request.url);
  let needsRedirect = false;

  if (productionHostnames.has(url.hostname)) {
    if (url.origin !== canonicalOrigin) {
      url.protocol = "https:";
      url.hostname = "reminders.work";
      url.port = "";
      needsRedirect = true;
    }
  }

  if (url.pathname.length > 1 && url.pathname.endsWith("/")) {
    url.pathname = url.pathname.replace(/\/+$/u, "") || "/";
    needsRedirect = true;
  }

  if (!needsRedirect) return null;
  return Response.redirect(url.toString(), 301);
}
