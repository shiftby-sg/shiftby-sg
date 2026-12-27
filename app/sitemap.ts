import type { MetadataRoute } from "next";
import { insightHref } from "@/lib/insight-slugs";

import {
  getAbsoluteUrl,
  pageMetadataEntries
} from "@/content/discoverability";
import { getResourceSummaries } from "@/lib/resource-index";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = Object.values(pageMetadataEntries)
    .filter((entry) => entry.path !== "/perspective")
    .map((entry) => ({
    url: getAbsoluteUrl(entry.path),
    changeFrequency: "monthly",
    priority: entry.path === "/" ? 1 : 0.8
    }));

  const resourceRoutes: MetadataRoute.Sitemap = getResourceSummaries().map((resource) => ({
    url: getAbsoluteUrl(insightHref(resource.slug)),
    changeFrequency: "monthly",
    priority: 0.7
  }));

  return [...staticRoutes, ...resourceRoutes];
}
