import Link from "next/link";
import type { Metadata } from "next";

import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";
import styles from "../organizational-memory/organizational-memory.module.css";
import local from "./accountability.module.css";

export const metadata: Metadata = getPageMetadata(pageMetadataEntries.humanAiAccountability);

function Eyebrow({ children }: { children: string }) {
  return <p className={`${styles.eyebrow} ${local.eyebrow}`}><b>{children}</b><span aria-hidden="true" /></p>;
}

function DecisionExample() {
  return (
    <figure className={styles.illustrationFigure}>
      <div className={local.roles}>
        <div>
          <svg viewBox="0 0 180 170" className={styles.illustration} aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
            <defs>
              <linearGradient id="mint" x2=".6" y2="1">
                <stop stopColor="#fff"/>
                <stop offset="1" stopColor="#d6f6f2"/>
              </linearGradient>
              <linearGradient id="lilac" x2=".7" y2="1">
                <stop stopColor="#fff"/>
                <stop offset="1" stopColor="#ebe8ff"/>
              </linearGradient>
            </defs>
            <g transform="translate(44 24) skewX(-8)">
              <rect width="108" height="120" rx="9" fill="url(#mint)" stroke="#28aaa4"/>
              <path d="M19 23H56M19 39H89M19 52H86M19 94H69" stroke="#65bfb9"/>
              <rect x="14" y="62" width="80" height="19" rx="3" fill="#92e0d7"/>
              <path d="M20 72H82" stroke="#087972"/>
            </g>
          </svg>
          <span>AI proposes</span>
        </div>
        <div>
          <svg viewBox="180 0 180 170" className={styles.illustration} aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
            <circle cx="270" cy="84" r="67" stroke="#9b8ae9" fill="url(#lilac)" strokeDasharray="6 6"/>
            <g stroke="#514bbb" strokeWidth="4">
              <circle cx="259" cy="72" r="33" fill="#fff"/>
              <path d="M283 96L308 121" strokeWidth="9"/>
              <path d="M243 65H275M243 78H265" stroke="#19a099"/>
            </g>
          </svg>
          <span>Reviewer challenges</span>
        </div>
        <div>
          <svg viewBox="360 0 180 170" className={styles.illustration} aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
            <circle cx="450" cy="84" r="67" fill="url(#lilac)" stroke="#a396ee"/>
            <g stroke="#514bbb" fill="#dad6ff" strokeWidth="3.5">
              <circle cx="450" cy="61" r="21"/>
              <path d="M409 116C411 76 488 76 491 116Q450 133 409 116Z"/>
            </g>
            <circle cx="492" cy="120" r="26" fill="#e6faf5" stroke="#07817b"/>
            <path d="M480 120l8 8 16-18" stroke="#07817b" strokeWidth="5"/>
          </svg>
          <span>Approver decides</span>
        </div>
      </div>
      <figcaption className={local.caption}>Example: A decision requiring human authorization.</figcaption>
    </figure>
  );
}

export default function HumanAiAccountabilityPage() {
  return (
    <div className={`${styles.page} ${local.page}`}>
      <section className={`${styles.section} ${styles.hero}`} aria-labelledby="accountability-title">
        <div className={styles.heroCopy}>
          <Eyebrow>Human–AI Accountability</Eyebrow>
          <h1 id="accountability-title">Who answers for <span>AI-assisted work?</span></h1>
          <p>Define who can authorize AI-assisted actions, who can intervene and who answers for the outcome. Your organization remains accountable for its decisions, even when a supplier runs the system.</p>
        </div>
        <DecisionExample />
      </section>

      <section className={styles.section} aria-labelledby="problem-title">
        <div className={styles.split}>
          <div>
            <Eyebrow>The business problem</Eyebrow>
            <h2 id="problem-title">Could the reviewer stop the action?</h2>
          </div>
          <div className={styles.copy}>
            <p>A payment is due in <strong>ten minutes.</strong> The reviewer sees an AI recommendation but cannot open the supporting records, delay payment or reach anyone who can.</p>
            <p>The log shows the reviewer opened the case. What chance did they have to challenge it?</p>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="works-title">
        <div className={styles.split}>
          <div>
            <Eyebrow>How it works</Eyebrow>
            <h2 id="works-title">Give people the authority to act.</h2>
            <p className={styles.lead}>Some actions can proceed under agreed rules. Decide when a person must step in.</p>
          </div>
          <div>
            <dl className={local.distinctions}>
              <div><dt>Authority</dt><dd>Who can approve, restrict, pause or restart the work?</dd></div>
              <div><dt>Accountability</dt><dd>Who must explain the outcome and ensure any harm is addressed?</dd></div>
              <div><dt>Oversight</dt><dd>Who has the evidence, time and practical ability to challenge the work?</dd></div>
            </dl>
            <p className={styles.boundary}>Technical access alone does not grant decision authority. The level of oversight should reflect the consequences.</p>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="practice-title">
        <div className={styles.split}>
          <div>
            <Eyebrow>In practice</Eyebrow>
            <h2 id="practice-title">Who can grant the exception?</h2>
            <p className={styles.lead}>An AI agent recommends granting the request but flags missing eligibility evidence.</p>
          </div>
          <div className={styles.example}>
            <p className={styles.exampleTitle}>Illustrative example · A policy exception</p>
            <dl>
              <div><dt>Reviewer</dt><dd>Challenges the draft and asks for the missing record.</dd></div>
              <div className={styles.decidingDate}><dt>Authorized approver</dt><dd>Examines the evidence, grants or declines the exception and records why.</dd></div>
              <div><dt>Process owner</dt><dd>If new evidence changes the case, arranges a reassessment and checks that affected records are corrected.</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="evidence-title">
        <div className={styles.split}>
          <div>
            <Eyebrow>Evidence to ask for</Eyebrow>
            <h2 id="evidence-title">Can you show who did what, and why?</h2>
            <p className={styles.lead}>Choose one disputed AI-assisted decision and trace what happened.</p>
          </div>
          <div>
            <ul className={styles.questions}>
              <li>Who had authority to decide?</li>
              <li>What evidence was available at the time?</li>
              <li>Who challenged, changed or stopped the action?</li>
              <li>Who verified the correction? Who authorized the work to resume?</li>
            </ul>
            <p className={styles.boundary}>Repeat the check when systems, responsibilities or suppliers change.</p>
          </div>
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="cta-title">
        <div>
          <h2 id="cta-title">Make decision authority explicit.</h2>
          <p>Our AI Governance &amp; Quality Architecture service helps define decision rights, evidence requirements, human oversight and escalation procedures.</p>
        </div>
        <Link href="/services#ai-governance-quality-architecture">Explore AI Governance &amp; Quality Architecture <span aria-hidden="true">→</span></Link>
      </section>
    </div>
  );
}
