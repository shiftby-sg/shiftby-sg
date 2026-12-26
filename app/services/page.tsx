import Link from "next/link";
import type { Metadata } from "next";

import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";

import styles from "./services.module.css";

export const metadata: Metadata = getPageMetadata(pageMetadataEntries.services);

const services = [
  { id: "enterprise-knowledge-context-architecture", legacyId: "organizational-memory", eyebrow: "WHICH KNOWLEDGE APPLIES?", title: "Enterprise Knowledge & Context Architecture", summary: "We help your team identify the sources, versions and conditions people and AI need for a specific decision.", example: "A team finds two versions of a policy. Which one governed the request on the day it arrived?", output: "A source map showing who owns each version, when it applied and how to find the evidence behind it.", outputLead: "Source map", link: "/capabilities/organizational-memory", linkLabel: "Explore Organizational Memory", branching: false },
  { id: "ai-agentic-solution-architecture", legacyId: "bounded-ai", eyebrow: "WHAT CAN AI DO?", title: "AI & Agentic Solution Architecture", summary: "We design where to use rules, what an AI agent may do and when it must hand work to a person.", example: "Has the applicable policy been confirmed?", output: "A workflow design showing permitted inputs, tools, checks and human handoffs.", outputLead: "Workflow design", link: "/capabilities/bounded-ai", linkLabel: "Explore Bounded AI", branching: true },
  { id: "ai-governance-quality-architecture", legacyId: "human-ai-accountability", eyebrow: "WHO CAN ACT, AND ON WHAT EVIDENCE?", title: "AI Governance & Quality Architecture", summary: "We help define who can authorize an action, how to assess AI recommendations and what evidence people need to challenge them.", example: "An authorized person decides whether to grant the exception. They need the applicable policy, reasons for the recommendation and any open questions.", output: "A decision rights matrix and evaluation plan showing who can approve, what to check and when to escalate.", outputLead: "Decision rights matrix and evaluation plan", link: "/capabilities/human-ai-accountability", linkLabel: "Explore Human–AI Accountability", branching: false }
] as const;

function ServiceExample({ service }: { service: (typeof services)[number] }) {
  return <div className={`${styles.example} ${service.branching ? styles.exampleBranching : ""}`}>
    <p className={styles.exampleTitle}>Illustrative example · A policy exception</p><p>{service.example}</p>
    {service.branching && <div className={styles.branch} aria-label="Possible workflow outcomes"><div><strong>Yes</strong><span>AI drafts a recommendation for review.</span></div><div><strong>Unclear</strong><span>Pause and ask a reviewer to resolve it.</span></div></div>}
  </div>;
}

function ServiceSection({ service }: { service: (typeof services)[number] }) {
  return <section aria-labelledby={`${service.id}-title`} className={styles.service} id={service.id}>
    <span className={styles.legacyAnchor} id={service.legacyId} aria-hidden="true" />
    <div className={styles.serviceCopy}><p className={styles.eyebrow}>{service.eyebrow}</p><h2 id={`${service.id}-title`}>{service.title}</h2><p className={styles.summary}>{service.summary}</p><Link className={styles.textLink} href={service.link}>{service.linkLabel} <span aria-hidden="true">→</span></Link></div>
    <div className={styles.serviceEvidence}><ServiceExample service={service} /><div className={styles.output}><h3>What you could receive</h3><p><strong>{service.outputLead}</strong> — {service.output}</p></div></div>
  </section>;
}

export default function ServicesPage() {
  return <div className={styles.page}>
    <section aria-labelledby="services-title" className={styles.hero}><div className={styles.heroCopy}><p className={styles.eyebrow}>SERVICES</p><h1 id="services-title">Enterprise knowledge and AI <span>architecture advisory</span></h1><p>We review existing designs and help shape new ones. Start with the question your team needs to answer.</p></div><nav aria-label="Choose a service" className={styles.serviceNav}><h2>Where do you need help?</h2>{services.map((service) => <a key={service.id} href={`#${service.id}`}>{service.id === services[0].id ? "Which knowledge applies?" : service.id === services[1].id ? "What can AI do?" : "Who can act, and on what evidence?"}<span aria-hidden="true">↓</span></a>)}</nav></section>
    <main className={styles.content}>{services.map((service) => <ServiceSection key={service.id} service={service} />)}
      <section aria-labelledby="engagement-title" className={`${styles.engagement} ${styles.service}`} id="engagement-model"><span className={styles.legacyAnchor} id="cross-cutting" aria-hidden="true" /><div className={styles.serviceCopy}><p className={styles.eyebrow}>WORKING WITH SHIFTBY</p><h2 id="engagement-title">What would your team take away?</h2><p className={styles.summary}>Choose one service or combine them. Together we agree on the decision, the evidence available and what your team needs to take forward.</p></div><div className={styles.engagementDetails}><div className={styles.engagementRows}><div><strong>Review an existing design</strong><span>Findings, risks and priorities for change</span></div><div><strong>Plan a new solution</strong><span>Architecture, design decisions and implementation guidance</span></div><div><strong>Assess a specific concern</strong><span>Agreed criteria, evidence reviewed, limitations and next steps</span></div></div><div className={styles.responsibilities}><h3>Who does what</h3><p>ShiftBy’s founder leads the review or design. Your team makes the decisions and owns implementation and operations with your chosen partners.</p><p>Testing requires agreed criteria, access and authorization. Our advisory work excludes legal advice, certification and independent assurance.</p></div></div></section>
      <section aria-labelledby="contact-title" className={styles.contactBand}><div><p className={styles.eyebrow}>LET’S TALK</p><h2 id="contact-title">What decision is your team facing?</h2><p>Tell our founder, Ananda Krishna Marri, what you’re trying to decide and where you’re stuck. An existing design or a new requirement is enough to start.</p></div><Link className={styles.contactLink} href="/contact">Discuss your requirement <span aria-hidden="true">→</span></Link></section>
    </main>
  </div>;
}
