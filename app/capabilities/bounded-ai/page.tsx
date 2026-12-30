import Link from "next/link";
import type { Metadata } from "next";

import { CapabilityClosing } from "../capability-closing";
import { EvidenceFigure } from "./evidence-figure";
import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";

import styles from "./bounded-ai.module.css";

export const metadata: Metadata = getPageMetadata(pageMetadataEntries.boundedAi);

const boundaries = [
  ["01", "Inputs", "What information and context may AI use?"],
  ["02", "Reasoning responsibilities", "What may AI interpret, infer or recommend?"],
  ["03", "Execution flow", "Which actions, handoffs and next steps are permitted?"],
  ["04", "Outputs", "What must the result convey, and when can it be used?"],
  ["05", "Resource use", "What limits apply to time, tokens and cost?"]
];

const evidenceQuestions = [
  "What was authorized?",
  "What happened and under what conditions?",
  "Which checks passed?",
  "How were exceptions handled?"
];

function BoundaryDiagram() {
  return (
    <figure className={styles.diagram} aria-labelledby="diagram-caption">
      <div className={styles.diagramTopline}>
        <strong className={styles.diagramStatus}><span aria-hidden="true" /> Task boundary</strong>
      </div>
      <div className={styles.diagramFlow} aria-label="Assigned work, permitted work and result requirements">
        <div className={styles.diagramNode}><strong>Assigned work</strong><span>Purpose and context</span></div>
        <div className={`${styles.diagramNode} ${styles.diagramNodePrimary}`}><strong>Permitted work</strong><span>Reasoning and permitted actions</span></div>
        <div className={styles.diagramNode}><strong>Result requirements</strong><span>Meaning and acceptance conditions</span></div>
      </div>
      <figcaption id="diagram-caption"><Link href="/doctrine">Governing Doctrine</Link> guides who can authorize AI work and who remains responsible.</figcaption>
    </figure>
  );
}

export default function BoundedAiPage() {
  return (
    <div className={styles.page}>
      <section className={`${styles.section} ${styles.hero}`} aria-labelledby="bounded-ai-title">
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>Bounded AI</p>
          <h1 id="bounded-ai-title">Keep AI work within <em>agreed limits.</em></h1>
          <p className={styles.heroLead}>Organizations set and maintain limits for AI tasks, agents and coordinated workflows to reduce the risk of drift.</p>
        </div>
        <BoundaryDiagram />
      </section>

      <section className={`${styles.section} ${styles.quietBand}`} aria-labelledby="suitability-title">
        <div className={styles.sectionIntro}><p className={styles.kicker}>Why boundaries matter</p><h2 id="suitability-title">Completed work can still <em>miss its purpose.</em></h2></div>
        <div className={styles.comparison}>
          <article className={styles.comparisonItem}><p className={styles.eyebrow}>Completion</p><h3>Did the task finish?</h3><p>The task returned a result.</p></article>
          <article className={`${styles.comparisonItem} ${styles.comparisonSummary}`}><p className={styles.eyebrow}>Fitness for purpose</p><h3>Does the result meet the need?</h3><p>Check its meaning, evidence and conditions for use.</p></article>
        </div>
        <p className={styles.sectionTakeaway}><strong>Drift</strong> is an unintended change in scope, context, responsibilities, expected results or permitted next steps.</p>
      </section>

      <section className={styles.section} aria-labelledby="boundaries-title">
        <div className={styles.sectionIntro}><p className={styles.kicker}>Five boundaries</p><h2 id="boundaries-title">Set clear limits <em>before work begins.</em></h2><p>Apply these limits to tasks, agents and workflows.</p></div>
        <ol className={styles.boundaryList}>{boundaries.map(([number, title, question]) => <li key={number}><span>{number}</span><h3>{title}</h3><p>{question}</p></li>)}</ol>
        <p className={styles.sectionTakeaway}>Reuse agreed methods and business rules. Budget for checks, retries and corrections.</p>
      </section>

      <section className={`${styles.section} ${styles.quietBand}`} aria-labelledby="pause-title">
        <div className={styles.split}>
          <div className={styles.sectionIntro}><p className={styles.kicker}>Controlled execution</p><h2 id="pause-title">Check before <em>continuing.</em></h2><p>Check that the result meets business requirements and is supported by evidence.</p></div>
          <div className={styles.policyPanel}><h3>If a check fails</h3><div className={styles.policyBranches}>
            <article><strong>Correct</strong><p>Revise within agreed limits.</p></article><article><strong>Restrict</strong><p>Continue only permitted work.</p></article><article><strong>Review</strong><p>Seek review when required.</p></article><article><strong>Stop</strong><p>Stop if required conditions remain unmet.</p></article>
          </div><p className={styles.authorityNote}>Approved rules, delegated authority or human review determine whether work can continue.</p><p className={styles.authorityNote}>Passing a check alone does not authorize action.</p></div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="evidence-title">
        <div className={styles.traceability}>
          <div className={styles.sectionIntro}><p className={styles.kicker}>Execution visibility</p><h2 id="evidence-title">Make actions and decisions <em>traceable.</em></h2><p>Identify where work went off course and where to intervene.</p><ol className={styles.evidenceList}>{evidenceQuestions.map((question, index) => <li key={question}><span>{String(index + 1).padStart(2, "0")}</span><p>{question}</p></li>)}</ol></div>
          <div><EvidenceFigure src="/governance/b3acd.webp" alt="Workflow run with source grounding marked Review Required" title="Source grounding review" className={styles.groundingFigure} /><p className={styles.caption}>The article was generated. Source grounding required further review.</p><details className={styles.driftDetails}><summary>How can we tell if drift has decreased?</summary><p>Assess comparable, representative runs against clear expectations and a stated baseline or justified comparison. Checks alone do not prove that drift has decreased.</p></details></div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.practiceBand}`} aria-labelledby="practice-title">
        <p className={styles.kicker}>ShiftBy in practice</p><h2 id="practice-title">We apply these boundaries <em>in our own work.</em></h2>
        <p className={styles.lead}>In Inspiral, we set limits on the inputs, actions and outputs of registered AI tasks.</p><p className={styles.lead}>ContentStudio uses Inspiral’s knowledge clusters to draft ShiftBy articles for review.</p>
        <div className={styles.practiceGrid}>
          <div><h3>Workflow checks</h3><EvidenceFigure src="/governance/eec1f.webp" alt="Recorded ContentStudio workflow with article quality checks" title="Article quality review" className={styles.workflowFigure} /><p className={styles.caption}>A separate run completed two review rounds.</p></div>
          <div><h3>Human approval</h3><EvidenceFigure src="/governance/article-quality-and-approval.webp" alt="Article quality checks and Ready for your approval panel" title="Human approval" className={styles.approvalFigure} /><p className={styles.caption}>Six checks passed. Approval pending.</p></div>
        </div>
        <strong className={styles.decision}>People decide whether to publish.</strong>
        <div className={styles.practiceFooter}><p>ContentStudio is a separately governed extension outside Inspiral’s core.</p><Link href="https://www.inspiral.dev/governance#bounded-ai">See Bounded AI in Inspiral ↗</Link></div>
      </section>

      <CapabilityClosing current="bounded-ai" />
    </div>
  );
}
