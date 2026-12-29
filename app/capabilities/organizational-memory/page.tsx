import type { Metadata } from "next";
import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";
import OrganizationalMemoryContent from "./organizational-memory-content";

export const metadata: Metadata = getPageMetadata(pageMetadataEntries.organizationalMemory);
export default function OrganizationalMemoryPage() {
  return <OrganizationalMemoryContent />;
}
