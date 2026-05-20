import type { MetadataRoute } from "next";
import { normalizePublicBaseUrl } from "@/lib/request-origin";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = normalizePublicBaseUrl(
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  );
  const routes = [
    "",
    "/menu",
    "/koszyk",
    "/zamowienie",
    "/regulamin",
    "/polityka-prywatnosci",
  ];
  return routes.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
