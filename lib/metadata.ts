import type { Metadata } from "next";

import {
  discoverabilityTopics,
  fallbackSiteUrl,
  pageMetadataEntries
} from "@/content/discoverability";
import { siteDescription, siteTitle } from "@/lib/site-data";

function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl;
}

function getMetadataBase() {
  return new URL(getSiteUrl());
}

export function isProductionIndexable() {
  return process.env.VERCEL_ENV === "production" ||
    (!process.env.VERCEL_ENV && process.env.NODE_ENV === "production");
}

export function getPageMetadata(
  entry: (typeof pageMetadataEntries)[keyof typeof pageMetadataEntries]
): Metadata {
  const pageTitle = entry.seoTitle ?? `${entry.title} | ${siteTitle}`;

  return {
    metadataBase: getMetadataBase(),
    title: {
      absolute: pageTitle
    },
    description: entry.description,
    keywords: [...discoverabilityTopics],
    alternates: {
      canonical: entry.path
    },
    openGraph: {
      type: "website",
      url: entry.path,
      title: pageTitle,
      description: entry.description,
      siteName: siteTitle,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ShiftBy — Enterprise Knowledge & AI Architecture Advisory" }]
    },
    twitter: {
      card: "summary",
      title: pageTitle,
      description: entry.description,
      images: ["/opengraph-image"]
    },
    robots: {
      index: isProductionIndexable(),
      follow: true
    }
  };
}

export function getMetadata(
  title: string,
  description = siteDescription,
  path = "/"
): Metadata {
  return getPageMetadata({
    title,
    seoTitle: `${title} | ${siteTitle}`,
    description,
    path
  });
}

export const rootMetadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: siteTitle,
    template: `%s | ${siteTitle}`
  },
  description: siteDescription,
  keywords: [...discoverabilityTopics],
  applicationName: siteTitle,
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    url: "/",
    title: siteTitle,
    description: siteDescription,
    siteName: siteTitle,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ShiftBy — Enterprise Knowledge & AI Architecture Advisory" }]
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
    images: ["/opengraph-image"]
  },
  robots: {
    index: isProductionIndexable(),
    follow: true
  }
};
