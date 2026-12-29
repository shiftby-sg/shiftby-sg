import type { Metadata } from "next";

import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";

import AIInPracticeContent from "./ai-in-practice-content";

export const metadata: Metadata = getPageMetadata(pageMetadataEntries.aiInPractice);

export default function AIInPracticePage() {
  return <AIInPracticeContent />;
}
