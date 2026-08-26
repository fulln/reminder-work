export function toWebcalUrl(url: string): string {
  const trimmed = url.trim();
  if (trimmed === "") return "";
  if (trimmed.startsWith("webcal://")) return trimmed;
  return trimmed.replace(/^https?:\/\//i, "webcal://");
}

export function toGoogleCalendarUrl(url: string): string {
  const webcalUrl = toWebcalUrl(url);
  if (webcalUrl === "") return "";
  return `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(webcalUrl)}`;
}
