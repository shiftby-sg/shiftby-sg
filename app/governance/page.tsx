import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import GovernanceContent from "./governance-content";

export const metadata: Metadata = {
  title: "Governance by Design | ShiftBy",
  description: "How ShiftBy embeds governance in knowledge, AI work, human decisions, engineering and operations."
};

export default function GovernancePage() {
  // Embed the small hero asset at build time so the first paint needs no SVG request.
  const wheel = readFileSync(join(process.cwd(), "public/governance/people-wheel.svg"));
  return <GovernanceContent wheelSrc={`data:image/svg+xml;base64,${wheel.toString("base64")}`} />;
}
