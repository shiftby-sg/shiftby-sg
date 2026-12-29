import Link from "next/link";
import type { Metadata } from "next";

import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";

import styles from "./services.module.css";

export const metadata: Metadata = getPageMetadata(pageMetadataEntries.services);

const services = [
  {
    id: "enterprise-knowledge-context-architecture",
    legacyIds: [
      "organizational-memory",
      "ai-knowledge-context-architecture",
      "rag-retrieval-assessment"
    ],
    eyebrow: "IS YOUR KNOWLEDGE READY FOR PEOPLE AND AI?",
    title: "Enterprise Knowledge & Context Architecture",
    summary: "We help enterprises design how people and AI find, understand and reuse knowledge across systems while preserving its meaning, evidence and conditions.",
    example: "An AI assistant retrieves two versions of a policy. Which version applies to this request, under what conditions and based on what evidence?",
    output: "A knowledge architecture and source map showing where information comes from, when it applies and how to keep it current.",
    link: "/capabilities/organizational-memory",
    linkLabel: "Explore Organizational Memory",
    branching: false,
    governance: false
  },
  {
    id: "ai-agentic-solution-architecture",
    legacyIds: ["bounded-ai", "ai-task-agent-workflow-advisory"],
    eyebrow: "HOW DO YOU KEEP AI WORK ON TRACK?",
    title: "AI & Agentic Solution Architecture",
    summary: "We design how AI agents, business rules, systems and people work together to help keep AI work aligned with its intended purpose and assigned responsibilities.",
    example: "Has the applicable policy been confirmed?",
    output: "A solution design showing how systems connect, what agents may do, which checks apply and when people step in.",
    link: "/capabilities/bounded-ai",
    linkLabel: "Explore Bounded AI",
    branching: true,
    governance: false
  },
  {
    id: "ai-governance-quality-architecture",
    legacyIds: [
      "human-ai-accountability",
      "ai-governance-human-oversight",
      "ai-assurance-evidence-review",
      "ai-security-red-teaming",
      "ai-evaluation-reliability"
    ],
    eyebrow: "CAN YOU TRUST AND CHALLENGE AI-ASSISTED DECISIONS?",
    title: "AI Governance & Quality Architecture",
    summary: "We help enterprises design quality checks, operational controls and human oversight so AI recommendations can be assessed, challenged and acted on by authorized people.",
    example: "An AI agent recommends granting an exception. Who can approve it, what evidence must they examine, and when should they intervene?",
    output: "A governance and evaluation plan covering decision rights, quality checks, required evidence and when to intervene or escalate.",
    link: "/capabilities/human-ai-accountability",
    linkLabel: "Explore Human–AI Accountability",
    branching: false,
    governance: true
  }
] as const;

type Service = (typeof services)[number];

function ServiceExample({ service }: { service: Service }) {
  return (
    <div
      className={`${styles.example} ${service.governance ? styles.governanceExample : ""}`}
    >
      <p className={styles.exampleTitle}>Illustrative example · A policy exception</p>
      <p>{service.example}</p>
      {service.branching && (
        <div className={styles.branch} aria-label="Possible workflow outcomes">
          <div>
            <strong>Yes</strong>
            <span>AI drafts a proposal for review.</span>
          </div>
          <div>
            <strong>Unclear</strong>
            <span>Pause and ask a reviewer to resolve it.</span>
          </div>
        </div>
      )}
    </div>
  );
}

function ServiceSection({ service }: { service: Service }) {
  return (
    <section
      aria-labelledby={`${service.id}-title`}
      className={styles.service}
      id={service.id}
    >
      {service.legacyIds.map((id) => (
        <span className={styles.legacyAnchor} id={id} aria-hidden="true" key={id} />
      ))}
      <div className={styles.serviceCopy}>
        <p className={styles.eyebrow}>{service.eyebrow}</p>
        <h2 id={`${service.id}-title`}>{service.title}</h2>
        <p className={styles.summary}>{service.summary}</p>
      </div>
      <div className={styles.serviceEvidence}>
        <ServiceExample service={service} />
        <div className={styles.output}>
          <h3>What you could receive</h3>
          <p>{service.output}</p>
        </div>
      </div>
      <Link className={styles.textLink} href={service.link}>
        {service.linkLabel} <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <section aria-labelledby="services-title" className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>SERVICES</p>
          <h1 id="services-title">
            Enterprise knowledge and AI <span>architecture advisory</span>
          </h1>
          <p>
            We review existing designs and help shape new ones.{" "}
            <Link href="/governance">Governance by Design</Link> informs all three services.
          </p>
        </div>
        <nav aria-label="Choose a service" className={styles.serviceNav}>
          <h2>Where do you need help?</h2>
          <a href="#enterprise-knowledge-context-architecture">
            Is your knowledge ready? <span aria-hidden="true">↓</span>
          </a>
          <a href="#ai-agentic-solution-architecture">
            How do you keep AI work on track? <span aria-hidden="true">↓</span>
          </a>
          <a href="#ai-governance-quality-architecture">
            Who can challenge an AI recommendation? <span aria-hidden="true">↓</span>
          </a>
        </nav>
      </section>

      <div className={styles.content}>
        {services.map((service) => (
          <ServiceSection key={service.id} service={service} />
        ))}
        <section
          aria-labelledby="engagement-title"
          className={`${styles.engagement} ${styles.service}`}
          id="engagement-model"
        >
          <span className={styles.legacyAnchor} id="cross-cutting" aria-hidden="true" />
          <div className={styles.serviceCopy}>
            <p className={styles.eyebrow}>WORKING WITH SHIFTBY</p>
            <h2 id="engagement-title">What would your team take away?</h2>
            <p className={styles.summary}>
              Choose one service or combine them. Together we agree on the
              decision, the evidence available and what your team needs to take
              forward.
            </p>
          </div>
          <div className={styles.engagementDetails}>
            <div className={styles.engagementRows}>
              <div>
                <strong>Review an existing design</strong>
                <span>Findings, risks and priorities for change</span>
              </div>
              <div>
                <strong>Plan a new solution</strong>
                <span>Architecture, design decisions and implementation guidance</span>
              </div>
              <div>
                <strong>Assess a specific concern</strong>
                <span>Agreed criteria, evidence reviewed, limitations and next steps</span>
              </div>
            </div>
            <div className={styles.responsibilities}>
              <h3>Who does what</h3>
              <p>
                ShiftBy’s founder leads the review or design. Your team makes
                the decisions and owns implementation and operations with your
                chosen partners.
              </p>
              <p>
                Testing requires agreed criteria, access and authorization. Our
                advisory work excludes legal advice, certification and
                independent assurance.
              </p>
            </div>
          </div>
        </section>
        <section aria-labelledby="contact-title" className={styles.contactBand}>
          <div>
            <p className={styles.eyebrow}>LET’S TALK</p>
            <h2 id="contact-title">What decision is your team facing?</h2>
            <p>
              Tell our founder, Ananda Krishna Marri, what you’re trying to
              decide and where you’re stuck. An existing design or a new
              requirement is enough to start.
            </p>
          </div>
          <div className={styles.contactActions}>
            <Link className={styles.contactLink} href="/contact">
              Discuss your requirement <span aria-hidden="true">→</span>
            </Link>
            <Link className={styles.textLink} href="/business-value">
              Explore Business Value <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
