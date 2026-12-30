"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { base, media } from "./governance-media";
import { governanceWheelAlt } from "@/content/governance-wheel";
import Image from "next/image";
import { useState } from "react";
import styles from "./governance.module.css";

const GovernanceDialog = dynamic(() => import("./governance-dialog"));
const groups = [
 { title: "Knowledge and quality", standards: [
  { name: "Organizational Memory & Reuse", action: "Preserve context", description: "Keep the source, context and limits on reuse together." },
  { name: "Quality & Qualification", action: "Check suitability", description: "Decide what makes information suitable for the task." },
  { name: "Lineage & Traceability", action: "Trace evidence", description: "Record links among sources, results, assessments and decisions." },
 ] },
 { title: "AI and authority", standards: [
  { name: "Bounded Agentic Standard", action: "Define permitted tasks", description: "Set limits on what AI can use, conclude and do." },
  { name: "Human–AI Accountability", action: "Retain human authority", description: "Separate AI assessments from authorized human decisions." },
  { name: "AI FinOps", action: "AI FinOps — Manage AI costs", description: "Check the budget before sending a request. Include retries and distinguish estimated costs from actual charges." },
 ] },
 { title: "Engineering and operations", standards: [
  { name: "macOS Central Mechanism", action: "Control execution", description: "Run registered Inspiral tasks through one shared mechanism on macOS." },
  { name: "Flow Execution & Observability", action: "Monitor workflows", description: "Define how work starts, waits, resumes and records progress." },
  { name: "Security & Access Control", action: "Protect information", description: "Define who may use a resource, what they may do and where data may go." },
 ] },
];
const perspectives = [
 ["Data and knowledge", "Which evidence applies?"],
 ["AI governance", "What may AI do within the time and budget available?"],
 ["Human–AI accountability", "Who decides and can intervene?"],
 ["Technology", "How do systems enforce the rules?"],
 ["Risk and assurance", "How do we know the controls work?"]
];
function Evidence({ name, show, label }: {name: string; show: (name: string) => void; label?: string}) {
 const item = media[name];
 return <button className={styles.evidence} type="button" onClick={() => show(name)}>
   <Image src={base + item[0]} width={600} height={300} alt="" /><span>{label ?? item[1]}</span>
 </button>;
}
export default function GovernanceContent({ wheelSrc }: { wheelSrc: string }) {
 const [open, setOpen] = useState<string | null>(null);
 return <div className={styles.page}>
 <section className={styles.section} id="governance-start"><div className={styles.copy}>
  <p className={styles.kicker}>Governance by Design</p><h1>Help people achieve more.<br /><em>Retain human accountability.</em></h1>
  <p>At ShiftBy, governance is part of how we work. It shapes how we use information, delegate tasks to AI and make decisions.</p>
  <a className={styles.link} href="#outcomes">See governance in practice ↓</a>
 </div>
 <button type="button" className={styles.wheel} aria-haspopup="dialog" onClick={() => setOpen("wheel")}
  aria-label={`Enlarge governance wheel. ${governanceWheelAlt}`}>
  <Image src={wheelSrc} width={520} height={520} alt="" loading="eager" unoptimized decoding="sync" />
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
   <circle cx="10" cy="10" r="7" /><path d="M15 15l6 6M7 10h6M10 7v6" />
  </svg>
 </button>
 </section>
 <section className={styles.section} id="outcomes"><div className={styles.copy}><p className={styles.kicker}>Governance in practice</p><h2>Can we trace an article back to its sources?</h2><p>In Inspiral’s ContentStudio, AI helps draft and check articles. People decide what to publish.</p></div>
 <figure className={styles.source}><Image src={base+"source-article.webp"} width={1440} height={696} alt="Sources connect through knowledge to an article" /><figcaption><span>Sources</span><span>Knowledge</span><span>Draft</span></figcaption></figure>
 <div className={styles.valuePath}>Editors can verify a claim against its source before publishing.</div>
 <a className={styles.link} href="https://inspiral.dev/use-cases/shiftby">See ContentStudio in practice ↗</a></section>
 <section id="organizational-memory" className={`${styles.section} ${styles.memory}`}>
  <div className={styles.copy}>
   <p className={styles.kicker}>Organi&shy;zational Memory</p>
   <h2>What knowledge can we rely on?</h2>
   <p>In Inspiral, we link knowledge to its sources and context so people can judge when it applies.</p>
  </div>
  <button type="button" className={styles.memoryZoom} aria-label="Enlarge Organizational Memory diagram" aria-haspopup="dialog" onClick={() => setOpen("memory")}>
   <Image className={styles.memoryImage} src={base + "organizational-memory.svg"} width={726} height={614}
   alt="The highlighted path links people, apps and AI agents to related ideas and their original source." />
   <span aria-hidden="true">⤢</span>
  </button>
  <div className={styles.memoryLinks}>
   <Link className={styles.link} href="/capabilities/organizational-memory">Explore Organizational Memory →</Link>
   <div role="group" aria-label="Source examples">
    <button type="button" aria-haspopup="dialog" onClick={() => setOpen("cluster")}>Trace a question</button>
    <button type="button" aria-haspopup="dialog" onClick={() => setOpen("lineage")}>Trace an article</button>
   </div>
  </div>
 </section>
 <section className={styles.section}>
  <div className={styles.copy}>
   <p className={styles.kicker}>Bounded AI</p>
   <h2>What is AI allowed to do?</h2>
   <p>People define the task, the sources AI may use and the conclusions it may draw. These limits help reduce the risk of AI exceeding its authority.</p>
   <Link className={styles.link} href="/capabilities/bounded-ai">Explore Bounded AI →</Link>
  </div>
  <div className={styles.visuals}>
   <figure className={styles.workflowPreview}>
    <figcaption>ContentStudio workflow</figcaption>
    <Image src={base + media.ready[0]} width={3440} height={1180} alt="Seven stages from source selection to the final source check" />
   </figure>
   <div className={styles.outcomes}>
    <button onClick={() => setOpen("ready")} type="button"><strong>Ready for approval</strong><span>All seven stages completed</span></button>
    <button onClick={() => setOpen("held")} type="button"><strong>Review required</strong><span>A source check put the article on hold</span></button>
   </div>
  </div>
 </section>
 <section className={styles.section}>
  <div className={styles.copy}>
   <p className={styles.kicker}>Human–AI accountability</p>
   <h2>Delegate the work. Retain accountability.</h2>
   <p>People can delegate tasks and checks to AI. They remain responsible for decisions and actions.</p>
   <Link className={styles.link} href="/capabilities/human-ai-accountability">Explore Human–AI Accountability →</Link>
  </div>
  <div className={styles.visuals}>
   <Evidence name="review" label="AI questioned a label. A reviewer decides whether it fits." show={setOpen}/>
   <Evidence name="publish" label="Six checks passed. An editor still decides whether to publish." show={setOpen}/>
  </div>
 </section>
 <section className={styles.section}>
  <div className={styles.copy}>
   <h2>How do we govern AI in everyday work?</h2>
   <p>Five questions guide how we use AI across business processes, data and knowledge, technology and operations.</p>
   <a className={styles.link} href="#standards">See our standards →</a>
  </div>
  <div className={styles.perspectives}>
   <div className={styles.grid}>
    {perspectives.map(([topic, question]) => <div key={topic}><b>{topic}</b><span>{question}</span></div>)}
   </div>
  </div>
 </section>
 <section className={styles.section} id="standards">
  <div className={styles.wide}>
   <h2>How governance shapes our systems</h2>
   <p>Nine engineering standards guide how we build, run and monitor our systems.</p>
   <div className={styles.standards}>
    {groups.map(({title, standards}) => (
     <div key={title}>
      <h3>{title}</h3>
      <ul>{standards.map(({action}) => <li key={action}>{action}</li>)}</ul>
     </div>
    ))}
   </div>
   <details className={styles.details}>
    <summary>Explore all nine standards</summary>
    <div className={styles.explanations}>
     {groups.flatMap(group => group.standards).map(({name, description}) => (
      <p key={name}><b>{name}</b><br />{description}</p>
     ))}
    </div>
   </details>
   <a className={styles.link} href="https://inspiral.dev/governance">Governance in Inspiral ↗</a>
  </div>
 </section>
 <section className={styles.section}>
  <div className={styles.wide}>
   <p className={styles.kicker}>Operations and risk</p>
   <h2>Mon&shy;itor&shy;ing work and managing risk</h2>
   <div className={styles.risk}>
    <div>
     <h3>A sample of Inspiral runs</h3>
     <div className={styles.numbers}>
      <div><strong>25</strong><span>Runs completed</span></div>
      <div><strong>4</strong><span>Took unusually long</span></div>
     </div>
     <Evidence name="performance" label="View performance details" show={setOpen}/>
     <p className={styles.chartNote}>The chart excludes four slow runs flagged for review.</p>
    </div>
    <div>
     <h3>AI FinOps</h3>
     <p>Who can approve spending beyond the AI budget?</p>
     <h3>Data protection and cybersecurity</h3>
     <p>Who may use the data, and for what purpose?</p>
     <details className={styles.details}>
      <summary>How we assess risk</summary>
      <p>We consider privacy, data protection, cybersecurity and resilience. We ask what records can verify access.</p>
      <p>Cost estimates should include checks and retries. The chart measures elapsed time. It does not show spending.</p>
      <p>Our initial approach draws on the NIST AI Risk Management Framework and its Generative AI Profile. Further work remains.</p>
     </details>
    </div>
   </div>
  </div>
 </section>
 <section className={styles.section+" "+styles.closing}><div className={styles.copy}><p className={styles.kicker}>Your business opportunity</p><h2>What could your people achieve with AI?</h2><p>Let’s identify where AI could help, which risks to manage and where human judgment matters.</p><Link className={styles.cta} href="/contact">Discuss your business needs →</Link>
 <div><Link className={styles.link} href="/business-value">Explore Business Value<span aria-hidden="true">&nbsp;→</span></Link></div>
 </div><ul><li>Research you rarely have time for</li><li>Knowledge that’s hard to find</li><li>Routine tasks that leave little time for review</li></ul></section>
 {open && <GovernanceDialog open={open} onClose={() => setOpen(null)} />}
 </div>;
}
