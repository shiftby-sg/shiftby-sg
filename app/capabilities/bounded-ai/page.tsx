import Link from "next/link";
import type { Metadata } from "next";

import { CapabilitySwitcher } from "@/components/capabilities/CapabilitySwitcher";
import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";

import styles from "./bounded-ai.module.css";

export const metadata: Metadata = getPageMetadata(pageMetadataEntries.boundedAi);

const boundaries = [
  ["01", "Inputs", "What context is required?"],
  ["02", "Reasoning", "What may AI infer or recommend?"],
  ["03", "Actions", "Which tools and effects are allowed?"],
  ["04", "Results", "What must be checked before use?"],
  ["05", "Resources", "What limits apply to time, cost and tokens across retries?"]
];

const evidenceQuestions = [
  "What was the task allowed to do?",
  "What actually ran, and under which limits?",
  "Did the result pass the checks required for its purpose?",
  "What happened when a limit or check failed?"
];

function BoundaryDiagram() {
  return (
    <figure className={styles.diagram} aria-labelledby="diagram-caption">
      <div className={styles.diagramTopline}>
        <span className={styles.diagramStatus}><span aria-hidden="true" /> Task boundary</span>
        <span>Defined before execution</span>
      </div>
      <div className={styles.diagramFlow} aria-label="A bounded AI task moves from an assigned request through permitted work to a checked result">
        <div className={styles.diagramNode}>
          <span className={styles.nodeIndex}>01</span>
          <strong>Request</strong>
          <span>Purpose · context</span>
        </div>
        <span className={styles.flowArrow} aria-hidden="true">→</span>
        <div className={`${styles.diagramNode} ${styles.diagramNodePrimary}`}>
          <span className={styles.nodeIndex}>02</span>
          <strong>AI task</strong>
          <span>Reason · act · pause</span>
        </div>
        <span className={styles.flowArrow} aria-hidden="true">→</span>
        <div className={styles.diagramNode}>
          <span className={styles.nodeIndex}>03</span>
          <strong>Check</strong>
          <span>Pass · correct · review</span>
        </div>
      </div>
      <figcaption id="diagram-caption">
        The task can proceed only within its assigned purpose, permissions and limits.
      </figcaption>
    </figure>
  );
}

export default function BoundedAiPage() {
  return (
    <div className={styles.page}>
      <section className={`${styles.section} ${styles.hero}`} aria-labelledby="bounded-ai-title">
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>AI governance · Bounded AI</p>
          <h1 id="bounded-ai-title">Keep AI work within agreed limits.</h1>
          <p className={styles.heroLead}>
            Bounded AI helps teams define what AI may do, check its work and decide when it must pause or involve a person.
          </p>
          <p className={styles.heroNote}>
            The aim is useful judgment within defined conditions, not predetermined answers or autonomy for its own sake.
          </p>
        </div>
        <BoundaryDiagram />
      </section>

      <section className={`${styles.section} ${styles.quietBand}`} aria-labelledby="suitability-title">
        <div className={styles.sectionIntro}>
          <p className={styles.kicker}>Why boundaries matter</p>
          <h2 id="suitability-title">A plausible answer can still exceed its brief.</h2>
          <p>Leaders need to know whether the result fits the assigned business responsibility, including its qualifications.</p>
        </div>
        <div className={styles.comparison} aria-label="Supplier assessment compared with AI summary">
          <article className={styles.comparisonItem}>
            <p className={styles.eyebrow}>Supplier assessment</p>
            <p className={styles.comparisonQuote}>“Suitable for a <mark>pilot only</mark>.”</p>
            <p className={styles.comparisonDetail}>The qualification limits where the recommendation can be used.</p>
          </article>
          <article className={`${styles.comparisonItem} ${styles.comparisonSummary}`}>
            <p className={styles.eyebrow}>AI summary</p>
            <p className={styles.comparisonQuote}>“Suitable.”</p>
            <p className={styles.comparisonDetail}>The summary drops the condition. It sounds clear, but changes the meaning.</p>
          </article>
        </div>
        <p className={styles.sectionTakeaway}>Clear boundaries and checks help keep the qualification attached, so an unverified summary is not treated as ready for wider use.</p>
      </section>

      <section className={styles.section} aria-labelledby="boundaries-title">
        <div className={styles.sectionIntro}>
          <p className={styles.kicker}>What must be bounded</p>
          <h2 id="boundaries-title">Set the limits before work begins.</h2>
          <p>Each task needs explicit conditions for its inputs, judgment, actions, result and resources.</p>
        </div>
        <ol className={styles.boundaryList}>
          {boundaries.map(([number, title, question]) => (
            <li key={number}>
              <span className={styles.boundaryNumber}>{number}</span>
              <h3>{title}</h3>
              <p>{question}</p>
            </li>
          ))}
        </ol>
        <p className={styles.sectionTakeaway}>Limits include cumulative time, token and cost allowances across retries and delegated work.</p>
      </section>

      <section className={`${styles.section} ${styles.quietBand}`} aria-labelledby="pause-title">
        <div className={styles.sectionIntro}>
          <p className={styles.kicker}>When to pause</p>
          <h2 id="pause-title">A failed check changes what happens next.</h2>
          <p>Unclear policy context is not permission to guess or continue as if the check passed.</p>
        </div>
        <div className={styles.policyPanel}>
          <p className={styles.eyebrow}>Illustrative example · Policy exception</p>
          <h3>Has the applicable policy been confirmed?</h3>
          <div className={styles.policyBranches}>
            <article>
              <span className={styles.branchLabel}>Policy unclear — Pause</span>
              <p>Stop this decision path and ask for the missing policy or a reviewer’s assessment.</p>
            </article>
            <article>
              <span className={styles.branchLabel}>Policy confirmed — Draft</span>
              <p>AI may prepare a recommendation for review within the confirmed policy.</p>
            </article>
          </div>
          <p className={styles.authorityNote}>Only an authorized approver can grant the exception. A draft or a passed check does not grant authority.</p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="evidence-title">
        <div className={styles.sectionIntro}>
          <p className={styles.kicker}>Evidence for leaders</p>
          <h2 id="evidence-title">Show what the boundary did.</h2>
          <p>Evidence should connect the assigned responsibility to the run, checks, exceptions and next action.</p>
        </div>
        <ol className={styles.evidenceList}>
          {evidenceQuestions.map((question, index) => (
            <li key={question}><span>{String(index + 1).padStart(2, "0")}</span><p>{question}</p></li>
          ))}
        </ol>
        <aside className={styles.baselineNote}>
          <strong>Controls show how work is bounded.</strong>
          <p>Here, drift means an unintended departure from agreed purpose, context, responsibilities or result requirements. It does not mean statistical or model drift. A reduction claim needs comparable, representative runs assessed against explicit expectations and measured against a stated baseline or justified comparator. Controls alone do not prove a reduction.</p>
        </aside>
      </section>

      <section className={`${styles.section} ${styles.ctaBand}`} aria-labelledby="bounded-cta-title">
        <div>
          <p className={styles.kicker}>Apply Bounded AI</p>
          <h2 id="bounded-cta-title">Define the boundary before the workflow depends on AI.</h2>
          <p>ShiftBy helps teams design explicit responsibilities, checks, pause conditions and resource limits for AI tasks and agents.</p>
        </div>
        <Link className={styles.ctaLink} href="/services#bounded-ai">Explore AI &amp; Agentic Solution Architecture <span aria-hidden="true">→</span></Link>
      </section>

      <CapabilitySwitcher currentSlug="bounded-ai" />
    </div>
  );
}
