"use client";
import Link from "next/link";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import styles from "./governance.module.css";

const base = "/governance/";
const media: Record<string, [string,string,string]> = {
 memory: ["organizational-memory.svg","Organizational Memory","The highlighted path connects a source to a meaning and a knowledge cluster that people, apps and AI agents can use."],
 cluster: ["cluster-lineage.png","Inspiral cluster lineage","The question comes from passage 8. Other passages support the wider cluster."],
 lineage: ["article-lineage.png","ContentStudio article lineage","Recorded links connect a source passage to a claim, knowledge cluster and article."],
 ready: ["eec1f.png","Ready for approval","All seven workflow stages completed. Publication still requires a human decision."],
 held: ["b3acd.png","Held for review","Source grounding flagged the draft for review at stage 7. Approval is on hold."],
 review: ["human-review.png","Knowledge assessment — Human review required","The model found the statement faithful to the source but questioned its classification."],
 publish: ["publish-approval.png","Article publication — Human approval required","A person must confirm source disclosure and decide whether to publish."],
 performance: ["performance.png","Workflow performance","In the selected all-flows view of up to 25 retained runs, all 25 shown completed. Four duration outliers appear under Needs attention. The line excludes those four. Elapsed time includes waits."]
};
const mediaSize: Record<string, [number, number]> = {
 memory: [726, 614], cluster: [1474, 930], lineage: [3158, 1646], ready: [3440, 1180],
 held: [3440, 1180], review: [1390, 1495], publish: [1070, 220],
 performance: [2845, 1625]
};
const groups = [
 ["Knowledge and quality","Organizational Memory & Reuse","Quality & Qualification","Lineage & Traceability"],
 ["AI and authority","Bounded Agentic Standard","Human–AI Accountability","AI FinOps"],
 ["Engineering and operations","macOS Central Mechanism","Flow Execution & Observability","Security & Access Control"]
];
const explanations = [
 "Keep source, context and qualifications available for responsible reuse.",
 "Define purpose, inputs and criteria before assessing suitability.",
 "Record links among sources, results, assessments and decisions.",
 "Specify a task’s permitted inputs, judgment, outputs and effects.",
 "Separate AI assessments from authorized human decisions.",
 "Check applicable resource limits before sending a request.",
 "An Inspiral standard for running registered tasks through a shared macOS mechanism.",
 "Define how work starts, waits, resumes and records progress.",
 "Define who may use a resource, what they may do and where data may go."
];
function Evidence({ name, show }: {name: string; show: (name: string) => void}) {
 const item = media[name];
 return <button className={styles.evidence} type="button" onClick={() => show(name)}>
   <Image src={base + item[0]} width={600} height={300} alt="" /><span>{item[1]} ↗</span>
 </button>;
}
function RiskQuestions() {
 return <>
  <div className={styles.riskTopics}><span>Privacy</span><span>Data protection</span><span>Cybersecurity</span><span>Resilience</span></div>
  <p>Who could access the data? What records show the access check ran?</p>
 </>;
}
const articleChecks = [
 "Semantic QA", "Factual QA", "Responsible QA", "Editorial QA", "Semantic Title QA", "Source grounding"
];

function PublicationEvidence() {
 return <div className={styles.publication}>
  <h3>6 quality checks passed</h3>
  <ul>
   {articleChecks.map(check => <li key={check}><span aria-hidden="true">✓</span>{check}</li>)}
  </ul>
  <p>{media.publish[2]}</p>
  <Image unoptimized loading="eager" src={base + media.publish[0]} width={mediaSize.publish[0]} height={mediaSize.publish[1]}
   alt="Ready for your approval. Source disclosure is unchecked and Approve & publish is disabled." />
  <a href={base + "article-quality-and-approval.png"} target="_blank" rel="noopener noreferrer">
   View full article screenshot <span aria-hidden="true">↗</span>
  </a>
 </div>;
}

export default function GovernanceContent() {
 const [open, setOpen] = useState<string | null>(null);
 const dialog = useRef<HTMLDialogElement>(null);
 const viewer = useRef<HTMLDivElement>(null);
 const [zoomed, setZoomed] = useState(false);
 const canZoom = open === "lineage" || open === "performance" || open === "cluster" || open === "memory";
 const workflow = open === "held" || open === "ready";

 useLayoutEffect(() => {
  const el = dialog.current;
  if (!el) return;
  if (!open) {
   if (el.open) el.close();
   setZoomed(false);
   return;
  }
  if (!el.open) {
   el.showModal();
   el.scrollTop = 0;
  }
  // The workflow outcomes sit at the right edge.
  const image = viewer.current;
  if (image) {
   image.scrollTop = 0;
   image.scrollLeft = workflow ? image.scrollWidth : 0;
  }
 }, [open, workflow, zoomed]);
 return <div className={styles.page}>
 <section className={styles.section} id="governance-start"><div className={styles.copy}>
  <p className={styles.kicker}>Governance by Design</p><h1>Help people achieve more.<br /><em>Keep people accountable.</em></h1>
  <p>AI can help people tackle work they rarely have time for. At ShiftBy, we build governance into how we use data, delegate tasks to AI and make decisions.</p>
  <a className={styles.link} href="#outcomes">See governance in practice ↓</a>
 </div><div className={styles.people} role="img" aria-label="People at the center of processes, data, technology and operations"><span>Processes</span><span>Data</span><strong>People</strong><span>Technology</span><span>Operations</span></div></section>
 <section className={styles.section} id="outcomes"><div className={styles.copy}><p className={styles.kicker}>Governance in practice</p><h2>From sources to a review-ready draft.</h2><p>We use Inspiral to explore sources. In ContentStudio, AI drafts and checks articles. People decide what to publish.</p></div>
 <figure className={styles.source}><Image src={base+"source-article.png"} width={1440} height={696} alt="Sources connect through knowledge to an article" /><figcaption><span>Sources</span><span>Knowledge</span><span>Draft</span></figcaption></figure>
 <div className={styles.valuePath}><strong>Business result</strong><span>Editors can trace a claim to its source before publishing.</span></div>
 <a className={styles.link} href="https://inspiral.dev/use-cases/shiftby">See ContentStudio results ↗</a></section>
 <section id="organizational-memory" className={`${styles.section} ${styles.memory}`}>
  <div className={styles.copy}>
   <p className={styles.kicker}>Organizational Memory</p>
   <h2>What knowledge can we rely on?</h2>
   <p>Inspiral keeps sources and context together so people can judge whether prior knowledge fits a new question.</p>
  </div>
  <button type="button" className={styles.memoryZoom} aria-label="Enlarge Organizational Memory diagram" aria-haspopup="dialog" onClick={() => setOpen("memory")}>
   <Image className={styles.memoryImage} src={base + "organizational-memory.svg"} width={726} height={614}
   alt="In Inspiral, a highlighted path connects a source through its meaning to a knowledge cluster for people, apps and AI agents." />
   <span aria-hidden="true">⤢</span>
  </button>
  <div className={styles.memoryLinks}>
   <Link className={styles.link} href="/capabilities/organizational-memory">Explore Organizational Memory →</Link>
   <div>
    <button type="button" aria-haspopup="dialog" onClick={() => setOpen("cluster")}>Cluster lineage ↗</button>
    <button type="button" aria-haspopup="dialog" onClick={() => setOpen("lineage")}>Article lineage ↗</button>
   </div>
  </div>
 </section>
 <section className={styles.section}><div className={styles.copy}><p className={styles.kicker}>Bounded AI</p><h2>Keep AI aligned with its assignment.</h2><p>People set the task, the sources AI may use and the conclusions it may draw. These limits aim to reduce the risk of drift.</p><p>In ContentStudio, AI drafts and reviews work. A source check can still put an article on hold.</p><Link className={styles.link} href="/capabilities/bounded-ai">Explore Bounded AI →</Link></div><div className={styles.visuals}><Evidence name="ready" show={setOpen}/><div className={styles.outcomes}><button onClick={() => setOpen("ready")} type="button"><strong>Ready for approval</strong><span>7 of 7 stages complete ↗</span></button><button onClick={() => setOpen("held")} type="button"><strong>Review required</strong><span>6 of 7 complete. Stopped at grounding ↗</span></button></div></div></section>
 <section className={styles.section}><div className={styles.copy}><p className={styles.kicker}>Human–AI accountability</p><h2>Delegate the work. Retain accountability.</h2><p>People decide what AI may draft and check, and when a person must step in. They remain accountable for their decisions.</p><p>The article passed six checks. A person still has to confirm source disclosure and decide whether to publish.</p><Link className={styles.link} href="/capabilities/human-ai-accountability">Explore Human–AI Accountability →</Link></div><div className={styles.visuals}><Evidence name="review" show={setOpen}/><Evidence name="publish" show={setOpen}/></div></section>
 <section className={styles.section}><div className={styles.copy}><p className={styles.kicker}>Governance architecture</p><h2>Governance in everyday work.</h2><p>We ask who can act and what evidence they need.</p><h3>3 organizational capabilities</h3><ul><li>Organizational Memory</li><li>Bounded AI</li><li>Human–AI Accountability</li></ul><a className={styles.link} href="#standards">See all nine standards →</a></div><div className={styles.perspectives}><h3>5 governance perspectives</h3><div className={styles.grid}><div><b>Data & knowledge</b><span>Which evidence applies?</span></div><div><b>AI governance</b><span>What may AI do?</span></div><div><b>Human–AI accountability</b><span>Who can intervene?</span></div><div><b>Technology & architecture</b><span>What keeps systems reliable?</span></div></div><div className={styles.assurance}><b>Risk, Compliance & Assurance</b><span>How do we assess risk across all four?</span></div></div><details className={styles.compactDisclosure}><summary>Explore all 5 perspectives</summary><ul><li>Data & knowledge — Which evidence applies?</li><li>AI governance — What may AI do?</li><li>Human–AI accountability — Who can intervene?</li><li>Technology & architecture — What keeps systems reliable?</li><li>Risk, Compliance & Assurance — How do we assess risk across the others?</li></ul></details></section>
 <section className={styles.section} id="standards"><div className={styles.wide}><p className={styles.kicker}>From design to engineering</p><h2>How governance guides engineering.</h2><p>Nine internal standards guide our engineering work.</p><div className={styles.standards}>{groups.map(([title,...items])=><div key={title}><h3>{title}</h3><ul>{items.map(i=><li key={i}>{i}</li>)}</ul></div>)}</div><details className={styles.details}><summary>Explore all nine standards</summary><div className={styles.explanations}>{groups.flatMap(g=>g.slice(1)).map((name,i)=><p key={name}><b>{name}</b><br />{explanations[i]}</p>)}</div></details><p><a className={styles.link} href="https://inspiral.dev/governance">Governance in Inspiral ↗</a></p></div></section>
 <section className={styles.section}><div className={styles.wide}><p className={styles.kicker}>Operations and risk</p><h2>Examine risk as work runs.</h2><div className={styles.risk}><div><h3>Inspiral workflow sample</h3><div className={styles.numbers}><div><strong>25</strong><span>Runs completed</span></div><div><strong>4</strong><span>Duration outliers</span></div></div><p>Of the 25 runs shown across all workflows, four took unusually long.</p><Evidence name="performance" show={setOpen}/></div><div>
   <h3>ShiftBy’s risk baseline</h3>
   <p>ShiftBy has adopted an initial AI governance baseline informed by the NIST AI Risk Management Framework and its Generative AI Profile. Further improvements remain outstanding.</p>
   <div className={styles.fullRiskTopics}><RiskQuestions /></div>
   <details className={styles.compactDisclosure}><summary>Explore risk questions</summary><RiskQuestions /></details>
  </div></div></div></section>
 <section className={styles.section+" "+styles.closing}><div className={styles.copy}><p className={styles.kicker}>Your business opportunity</p><h2>What could your people achieve with AI?</h2><p>Let’s identify where AI could help, what risks to manage and which decisions should stay with your people.</p><Link className={styles.cta} href="/contact">Discuss your opportunity →</Link></div><ul><li>Research you rarely have time for</li><li>Knowledge that’s hard to find</li><li>Routine tasks that leave little time for review</li></ul></section>
 <dialog ref={dialog} className={styles.dialog} data-publication={open === "publish"} onCancel={event => {
   event.preventDefault();
   setOpen(null);
  }} aria-label={open ? media[open]?.[1] : "Evidence view"}>
  {open && media[open] && <>
   <div className={styles.dialogHeader}>
    <h2>{media[open][1]}</h2>
    <button type="button" className={styles.close} onClick={() => setOpen(null)} aria-label="Close enlarged view">×</button>
   </div>
   {open === "publish" ? <PublicationEvidence /> : <>
   <p>{media[open][2]}</p>
   {canZoom && <button className={styles.zoom} type="button" onClick={() => setZoomed(!zoomed)}>{zoomed ? "Fit image" : "Zoom in"}</button>}
   {(!canZoom || zoomed) && <p className={styles.swipeHint} data-workflow={workflow || zoomed}>Scroll the image to inspect the details.</p>}
   <div ref={viewer} className={styles.enlarged} data-workflow={workflow} data-scale={canZoom ? zoomed ? "detail" : "fit" : undefined} tabIndex={0} aria-label="Evidence image">
    <Image loading="eager" unoptimized src={base+media[open][0]} width={mediaSize[open][0]} height={mediaSize[open][1]} alt={media[open][1]}/>
   </div>
   </>}
  </>}
 </dialog>
 </div>;
}
