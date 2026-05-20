/**
 * NEXT_PUBLIC_APP_URL musi mieć schemat (`https://…`). Jeśli wpiszesz samą domenę,
 * dopisujemy `https://`, żeby nie powstały łańcuchy typu `domena.pl/api` bez hosta.
 */
export function normalizePublicBaseUrl(raw: string): string {
  const t = raw.trim().replace(/\/$/, "");
  if (!t) return "http://localhost:3000";
  if (/^https?:\/\//i.test(t)) return t;
  if (/^localhost(?::|$)/i.test(t) || /^127\.\d/.test(t)) return `http://${t}`;
  return `https://${t}`;
}

/**
 * Publiczny origin strony (np. https://bellanotte.com.pl).
 * Na Vercel: x-forwarded-host + x-forwarded-proto — nie zależy od literówki w NEXT_PUBLIC_APP_URL.
 */
export function getPublicOrigin(request: Request): string {
  const forwardedHost = request.headers.get("x-forwarded-host");
  const forwardedProto =
    request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() ?? "https";

  if (forwardedHost) {
    const host = forwardedHost.split(",")[0].trim();
    return `${forwardedProto}://${host}`;
  }

  try {
    return new URL(request.url).origin;
  } catch {
    return normalizePublicBaseUrl(
      process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
    );
  }
}
