import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/i18n";

export default function robots(): MetadataRoute.Robots {
  // AI/answer-engine crawlers are explicitly allowed (GEO). /api is not content.
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/werkplek/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
