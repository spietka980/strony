/**
 * URL przekierowania po „Zapłać”. Gdy backend zwróci domenę bez `https://`
 * (np. `bellanotte.com.pl/api/...`), samo ustawienie `location.href` potraktuje to
 * jak ścieżkę względną → `https://bellanotte.com.pl/bellanotte.com.pl/api/...` (404).
 */
export function resolvePaymentRedirectHref(redirectUrl: string): string {
  const u = redirectUrl.trim();
  if (!u) return "/";
  if (u.startsWith("https://") || u.startsWith("http://")) return u;
  if (u.startsWith("/")) return u;
  if (/^[a-z0-9][a-z0-9.-]*\.[a-z]{2,}(\/|$)/i.test(u)) {
    return `https://${u}`;
  }
  return `/${u.replace(/^\/+/, "")}`;
}
