import type { MetadataRoute } from "next";
import { normalizePublicBaseUrl } from "@/lib/request-origin";

export default function robots(): MetadataRoute.Robots {
  const base = normalizePublicBaseUrl(
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  );
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    sitemap: `${base}/sitemap.xml`,
  };
}
