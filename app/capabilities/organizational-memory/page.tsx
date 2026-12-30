import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";
import OrganizationalMemoryContent from "./organizational-memory-content";

export const metadata: Metadata = getPageMetadata(pageMetadataEntries.organizationalMemory);
export default function OrganizationalMemoryPage() {
  // Embed the original small hero SVG during static generation to avoid a critical request.
  const svg = readFileSync(join(process.cwd(), "public/organizational-memory/organizational-memory-master.svg"), "utf8");
  return <OrganizationalMemoryContent illustration={`data:image/svg+xml,${encodeURIComponent(svg)}`} />;
}
