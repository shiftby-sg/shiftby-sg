import type { Metadata } from "next";
import GovernanceContent from "./governance-content";

export const metadata: Metadata = {
  title: "Governance by Design | ShiftBy",
  description: "How ShiftBy embeds governance in knowledge, AI work, human decisions, engineering and operations."
};

export default function GovernancePage() {
  return <GovernanceContent />;
}
