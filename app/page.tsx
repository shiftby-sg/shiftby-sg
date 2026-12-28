import PassageDiagram from "@/components/passage-diagram";
import Link from "next/link";
import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

export const metadata = getPageMetadata(pageMetadataEntries.home);

const capabilities = [
  {
    name: "Organizational Memory",
    description: "Keep enterprise knowledge and context ready for people and AI agents.",
    icon: <path d="M2 13 24 2l22 11-22 11ZM2 24l22 11 22-11M2 35l22 11 22-11" />
  },
  {
    name: "Bounded AI",
    description: "Define boundaries for AI reasoning and execution to help reduce drift.",
    icon: <>
      <rect x="9" y="9" width="30" height="30" rx="5" />
      <path d="M16 2v7m8-7v7m8-7v7M16 39v7m8-7v7m8-7v7M2 16h7m-7 8h7m-7 8h7M39 16h7m-7 8h7m-7 8h7" />
    </>
  },
  {
    name: "Human–AI Accountability",
    description: "Clarify who can decide, intervene and answer for outcomes.",
    icon: <>
      <circle cx="15" cy="14" r="7" /><circle cx="35" cy="14" r="7" />
      <path d="M2 40a13 13 0 0 1 26 0m-2-10a12 12 0 0 1 20 10" />
    </>
  }
];

function PassageIllustration() {
  return (
    <figure className={styles.figure}>
      <PassageDiagram label="Highlighted passages from two source documents connect to meanings in one knowledge cluster. The cluster connects to the published article as a whole." />
      <figcaption aria-hidden="true"><span>Source passages</span><span>Knowledge cluster</span><span>Published Article</span></figcaption>
    </figure>
  );
}

export default function HomePage() {
  return (
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <p className={styles.eyebrow}>Enterprise Knowledge &amp; AI Architecture Advisory</p>
        <h1 id="hero-title">Execution changes. <span>Understanding preserves confidence.</span></h1>
        <p>We help enterprises use knowledge and AI to build further value, with <strong>Governance by Design</strong>.</p>
        <div className={styles.actions}>
          <Link className={styles.button} href="/contact">Discuss your requirement <span aria-hidden="true">↗</span></Link>
          <a href="#enterprise-challenge">Explore our approach <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <div className={styles.pair}>
        <section id="enterprise-challenge" aria-labelledby="challenge-title">
          <p className={styles.eyebrow}>The enterprise reality</p>
          <h2 id="challenge-title">Records can survive while context fades.</h2>
          <p>When AI informs a decision, which evidence applies? Who can act?</p>
        </section>
        <section id="business-value" aria-labelledby="value-title">
          <p className={styles.eyebrow}>Business value</p>
          <h2 id="value-title">Unlock further value from existing knowledge.</h2>
          <p>Reusing relevant knowledge can reduce repeated work, support informed decisions and reveal new opportunities.</p>
        </section>
      </div>

      <section id="capabilities" aria-labelledby="capabilities-title">
        <p className={styles.eyebrow}>Our capabilities</p>
        <h2 id="capabilities-title">Three capabilities for Enterprise Understanding.</h2>
        <ul className={styles.capabilities}>
          {capabilities.map(({ name, description, icon }) => (
            <li key={name}>
              <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
              <div><h3>{name}</h3><p>{description}</p></div>
            </li>
          ))}
        </ul>
        <Link href="/capabilities">Explore capabilities <span aria-hidden="true">→</span></Link>
      </section>

      <section className={styles.governance} id="governance" aria-labelledby="governance-title">
        <div>
          <p className={styles.eyebrow}>Our architectural approach</p>
          <h2 id="governance-title">Governance by Design.</h2>
          <p>Quality, control and accountability built into knowledge and AI architecture from the start.</p>
        </div>
        <div>
          <ul className={styles.counts}>
            <li><strong>3</strong> Organizational capabilities</li>
            <li><strong>5</strong> Governance perspectives</li>
            <li><strong>9</strong> Internal technical standards</li>
          </ul>
          <p>ShiftBy has adopted an initial AI governance baseline informed by the NIST AI Risk Management Framework and its Generative AI Profile. Further improvements remain outstanding.</p>
        </div>
      </section>

      <section id="services" aria-labelledby="services-title">
        <p className={styles.eyebrow}>Advisory services</p>
        <h2 id="services-title">Architecture advisory for your business.</h2>
        <p>Engage us for one service or a combination.</p>
        <ul className={styles.services}>
          <li><h3>Enterprise Knowledge &amp; Context Architecture</h3><p>Make relevant knowledge easier to recover and reuse.</p></li>
          <li><h3>AI &amp; Agentic Solution Architecture</h3><p>Define what AI should do and how its work will be assessed.</p></li>
          <li><h3>AI Governance &amp; Quality Architecture</h3><p>Design controls, evidence checks and accountability into AI workflows.</p></li>
        </ul>
        <Link href="/services">Explore services <span aria-hidden="true">→</span></Link>
      </section>

      <section id="inspiral-in-practice" className={styles.practice} aria-labelledby="inspiral-title">
        <div>
          <p className={styles.eyebrow}>In practice</p>
          <h2 id="inspiral-title">How ShiftBy uses Inspiral.</h2>
          <p><strong>We use Inspiral to qualify knowledge from our own sources.</strong></p>
          <p>We use an AI agent to investigate evidence and explore research questions. ContentStudio uses the same knowledge to develop and assess source-grounded articles.</p>
        </div>
        <PassageIllustration />
        <div className={styles.actions}>
          <a href="https://inspiral.dev/" target="_blank" rel="noopener noreferrer">Explore Inspiral <span aria-hidden="true">↗</span></a>
          <Link href="/insights/who-can-act-when-ai-goes-wrong">View published Article <span aria-hidden="true">→</span></Link>
        </div>
        <div className={styles.practiceMetrics} aria-label="ContentStudio workflow observations">
          <div className={styles.practiceMetric}>
            <strong>3m 14s</strong>
            <p>Median time from workflow start to a review-ready Article</p>
          </div>
          <div className={styles.practiceMetric}>
            <strong>73%</strong>
            <p>Recorded AI token usage for assessment, grounding and correction</p>
          </div>
          <p className={styles.practiceMetricNote}>ContentStudio · 15–23 Dec 2026 · 22 review-ready Articles · 4.11 million recorded tokens</p>
        </div>
      </section>

      <section id="engagement" className={styles.founder} aria-labelledby="engagement-title">
        <div>
          <p className={styles.eyebrow}>Founder-led advisory</p>
          <h2 id="engagement-title">Talk with our founder.</h2>
          <p><strong>Ananda Krishna Marri</strong><br />Founder &amp; Principal Advisor, ShiftBy</p>
          <p>More than 20 years in technology, including enterprise architecture and technology leadership.</p>
        </div>
        <div className={styles.actions}>
          <Link className={styles.button} href="/contact">Start a conversation <span aria-hidden="true">→</span></Link>
          <Link href="/about">Explore founder background <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </div>
  );
}
