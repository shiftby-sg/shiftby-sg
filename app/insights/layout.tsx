import type { Metadata } from "next";
import type { ReactNode } from "react";

import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = getPageMetadata(pageMetadataEntries.resources);

export default function InsightsLayout({ children }: { children: ReactNode }) {
  return children;
}
