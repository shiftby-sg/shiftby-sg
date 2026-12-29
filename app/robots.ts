import type { MetadataRoute } from "next";

import { fallbackSiteUrl } from "@/content/discoverability";
import { isProductionIndexable } from "@/lib/metadata";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl;

  const indexable = isProductionIndexable();

  return indexable ? {
    rules: { userAgent: "*", allow: "/" },
    host: baseUrl,
    sitemap: `${baseUrl}/sitemap.xml`
  } : {
    rules: { userAgent: "*", disallow: "/" }
  };
}
