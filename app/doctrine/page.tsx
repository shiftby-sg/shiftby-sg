import type { Metadata } from "next";
import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";
import DoctrineReader from "./reader";
export const metadata: Metadata = getPageMetadata(pageMetadataEntries.doctrine);
export default function DoctrinePage() { return <DoctrineReader />; }
