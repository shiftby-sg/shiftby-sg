import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";
import PolicyReader from "./reader";
export const metadata = getPageMetadata(pageMetadataEntries.aiPolicy);
export default function AiPolicyPage() { return <PolicyReader />; }
