"use client";

import Image from "next/image";
import { CapabilityClosing } from "../capability-closing";
import Link from "next/link";
import { useState } from "react";
import dynamic from "next/dynamic";
import styles from "./organizational-memory.module.css";

const EvidenceViewer = dynamic(() => import("../evidence-viewer").then(m => m.EvidenceViewer));

type Evidence = { src: string; alt: string; title: string; description: string };
const evidence: Evidence[] = [
  { src: "/organizational-memory/organizational-memory-master.svg", alt: "People, apps and AI agents connected to knowledge clusters, meanings and sources", title: "From source to use", description: "Follow the green line from a source through its meaning to a knowledge cluster. People, apps and AI agents can draw on that context." },
  { src: "/organizational-memory/why-inspiral-context.svg", alt: "Scattered records become connected context", title: "Recover the missing link", description: "Records and conversations hold different parts of a story. Connecting them preserves the meaning, conditions and evidence needed for reuse." },
  { src: "/organizational-memory/why-inspiral-context.svg", alt: "Records and conversations connected to meaning, conditions and evidence", title: "Meaning, conditions and evidence", description: "Original Inspiral illustration showing how records and conversations connect to meaning, conditions and supporting evidence." },
  { src: "/organizational-memory/qualified-path.webp", alt: "ChatGPT question about Bounded AI with a qualified path and supporting passages", title: "Inspect supporting evidence", description: "This Inspiral screenshot shows a question about Bounded AI, a qualified knowledge path and its supporting passages. People can inspect the evidence behind the response." },
  { src: "/organizational-memory/organizational-memory-master.svg", alt: "People, apps and AI agents draw on knowledge clusters connected to meanings and sources", title: "One foundation for people, apps and AI", description: "The original Inspiral illustration shows people, apps and AI agents connected to a shared foundation of knowledge clusters, meanings and sources." },
  { src: "/organizational-memory/qualified-path.webp", alt: "Selected qualified knowledge path and supporting evidence", title: "Inspect a source", description: "The private ChatGPT pilot shows how selected knowledge can be inspected with its supporting passages." },
  { src: "/organizational-memory/article-lineage.webp", alt: "Article lineage from source passages through knowledge to an article", title: "Trace an article", description: "Follow the path from a source passage through a knowledge cluster to a brief and article. A person still decides whether to publish." }
];

function Eyebrow({ children }: { children: string }) { return <p className={styles.eyebrow}>{children}<span aria-hidden="true" /></p>; }
function EvidenceButton({ item, onOpen }: { item: Evidence; onOpen: () => void }) {
  return <figure className={styles.mediaFigure}><button type="button" className={styles.mediaButton} aria-haspopup="dialog" onClick={onOpen} aria-label={`Enlarge ${item.title}`}><Image src={item.src} alt={item.alt} width={900} height={620} sizes="(max-width: 720px) 92vw, 45vw" decoding={item === evidence[0] ? "sync" : "async"} priority={item === evidence[0]} fetchPriority={item === evidence[0] ? "high" : "auto"} unoptimized /></button><figcaption>{item.title}</figcaption></figure>;
}

export default function OrganizationalMemoryContent() {
  const [selected, setSelected] = useState<Evidence | null>(null);
  return <div className={styles.page} lang="en">
    <section className={`${styles.section} ${styles.hero}`} aria-labelledby="memory-title"><div className={styles.heroCopy}><Eyebrow>Organizational Memory</Eyebrow><h1 id="memory-title">Is your enterprise knowledge <span>ready for people and AI?</span></h1><p>Keep enterprise knowledge connected to its sources and context, ready for people and AI to use responsibly.</p><p className={styles.doctrineBridge}><Link prefetch={false} href="/doctrine">Governing Doctrine</Link> sets the purpose and principles that guide how knowledge is prepared and used.</p></div><EvidenceButton item={evidence[0]} onOpen={() => setSelected(evidence[0])} /></section>
    <section className={styles.section} aria-labelledby="problem-title"><div className={styles.split}><div><Eyebrow>Business continuity</Eyebrow><h2 id="problem-title">Preserve understanding as your business changes.</h2></div><div className={styles.copy}><p>Keep important knowledge and its context accessible as people, systems and responsibilities change.</p><p>Retain the reasons behind decisions, alongside the records.</p></div></div><EvidenceButton item={evidence[1]} onOpen={() => setSelected(evidence[1])} /></section>
    <section className={styles.section} aria-labelledby="meaning-title"><div className={styles.split}><div><Eyebrow>Connected knowledge</Eyebrow><h2 id="meaning-title">Connect knowledge to its sources and meaning.</h2><p className={styles.lead}>Connect sources and business relationships so people and AI can judge where the knowledge applies.</p></div><div><EvidenceButton item={evidence[2]} onOpen={() => setSelected(evidence[2])} /><p className={styles.transition}>Keep supporting evidence within reach.</p></div></div></section>
    <section className={styles.section} aria-labelledby="reuse-title"><div className={styles.split}><div><Eyebrow>Review before reuse</Eyebrow><h2 id="reuse-title">Which knowledge still applies?</h2><p className={styles.lead}>Show whether knowledge is up to date, where it applies and what remains uncertain before reuse.</p></div><div><EvidenceButton item={evidence[3]} onOpen={() => setSelected(evidence[3])} /><p className={styles.boundary}>People review missing or conflicting evidence and decide whether the knowledge is suitable for use.</p></div></div></section>
    <section className={styles.section} aria-labelledby="foundation-title"><div className={styles.split}><div><Eyebrow>Responsible reuse</Eyebrow><h2 id="foundation-title">One knowledge foundation. <span>Multiple uses.</span></h2><p className={styles.lead}>Make relevant knowledge available across teams, applications and AI agents, with its context and supporting evidence.</p></div><div><EvidenceButton item={evidence[4]} onOpen={() => setSelected(evidence[4])} /><p className={styles.boundary}>Access and use stay within the permissions and purpose of the task.</p></div></div></section>
    <section className={`${styles.section} ${styles.practice}`} aria-labelledby="practice-title"><div><Eyebrow>ShiftBy in practice</Eyebrow><h2 id="practice-title">We use it in our own work.</h2><p className={styles.lead}>We use Inspiral, our non-commercial reference solution. People review and approve articles before publication.</p></div><div className={styles.practiceGrid}><div><h3>Explore in ChatGPT</h3><p>Explore selected knowledge and sources without changing them.</p><EvidenceButton item={evidence[5]} onOpen={() => setSelected(evidence[5])} /></div><div><h3>Trace an article</h3><p>ContentStudio drafts articles with links back to their sources.</p><EvidenceButton item={evidence[6]} onOpen={() => setSelected(evidence[6])} /></div></div><a className={styles.textLink} href="https://inspiral.dev/organizational-memory" target="_blank" rel="noreferrer">See Organizational Memory in Inspiral ↗</a></section>
    <CapabilityClosing current="organizational-memory" />
    {selected && <EvidenceViewer {...selected} onClose={() => setSelected(null)}>
      <p>{selected.description}</p>
    </EvidenceViewer>}
  </div>;
}
