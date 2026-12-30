import { governanceWheelAlt } from "@/content/governance-wheel";

export const base = "/governance/";
export const media: Record<string, [string,string,string]> = {
 wheel: ["people-wheel.svg","Governance by Design",governanceWheelAlt],
 memory: ["organizational-memory.svg","Organizational Memory","Follow the highlighted path to see how people, apps and AI agents can trace knowledge back to its source."],
 cluster: ["cluster-lineage.webp","How knowledge connects to its sources","Passage 8 supports this question. Other passages relate to the broader topic."],
 lineage: ["article-lineage.webp","From source to article","Recorded links connect a source passage to a claim, knowledge cluster and article."],
 ready: ["eec1f.webp","Ready for approval","All seven workflow stages completed. Publication still requires a human decision."],
 held: ["b3acd.webp","Held for review","Six of seven stages completed. The source check put the article on hold for review."],
 review: ["human-review.webp","A person reviews the AI assessment","AI found the statement faithful to its source. A reviewer must decide whether it describes a misconception or corrects one."],
 publish: ["publish-approval.webp","Article publication — Human approval required","A person must confirm source disclosure and decide whether to publish."],
 performance: ["performance.webp","Workflow performance","All 25 runs in this sample completed. Four took unusually long. The chart excludes those four runs. They appear under Needs attention. Elapsed time includes waits."]
};
