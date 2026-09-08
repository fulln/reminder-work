const canonicalOrigin = "https://reminders.work";
const productionHostnames = new Set(["reminders.work", "www.reminders.work"]);

export function canonicalRedirectFor(request: Request): Response | null {
  const url = new URL(request.url);
  if (!productionHostnames.has(url.hostname)) return null;
  if (url.origin === canonicalOrigin) return null;

  url.protocol = "https:";
  url.hostname = "reminders.work";
  url.port = "";
  return Response.redirect(url.toString(), 301);
}
