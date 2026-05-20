/**
 * URL przekierowania po „Zapłać”. Gdy backend zwróci domenę bez `https://`
 * (np. `bellanotte.com.pl/api/...`), samo ustawienie `location.href` potraktuje to
 * jak ścieżkę względną → `https://bellanotte.com.pl/bellanotte.com.pl/api/...` (404).
 */
export function resolvePaymentRedirectHref(redirectUrl: string): string {
  const u = redirectUrl.trim();
  if (!u) return "/";

  // Względna ścieżka z API — zawsze OK
  if (u.startsWith("/")) return u;
  if (u.startsWith("https://") || u.startsWith("http://")) return u;

  /* Wartość NEXT_PUBLIC_APP_URL w Vercelu czasem jest wklejona jako cała linia z .env,
   * np. "NEXT_PUBLIC_APP_URL=https://…/api/payments/mock…" — wytnij pierwsze http(s):// */
  const protocolIdx = u.search(/https?:\/\//i);
  if (protocolIdx !== -1) {
    return u.slice(protocolIdx);
  }

  const apiRel = u.indexOf("/api/");
  if (apiRel !== -1) {
    return u.slice(apiRel);
  }

  // domena.pl/… bez schematu
  if (/^[a-z0-9][a-z0-9.-]*\.[a-z]{2,}(\/|$)/i.test(u)) {
    return `https://${u}`;
  }

  return `/${u.replace(/^\/+/, "")}`;
}