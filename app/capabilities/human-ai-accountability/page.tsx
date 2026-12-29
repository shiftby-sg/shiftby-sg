import Link from "next/link";
import { RelatedLinks } from "../related-links";
import type { Metadata } from "next";

import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";
import { Evidence } from "./evidence";
import local from "./accountability.module.css";

export const metadata: Metadata = getPageMetadata(pageMetadataEntries.humanAiAccountability);

function Eyebrow({ children }: { children: string }) {
  return <p className={local.eyebrow}><b>{children}</b><span aria-hidden="true" /></p>;
}

function ParticipationRoles() {
  return (
    <figure>
      <div className={local.roles}>
        <div>
          <svg viewBox="0 0 180 170" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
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
          <span>AI participation</span>
        </div>
        <div>
          <svg viewBox="180 0 180 170" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
            <circle cx="270" cy="84" r="67" stroke="#9b8ae9" fill="url(#lilac)" strokeDasharray="6 6"/>
            <g stroke="#514bbb" strokeWidth="4">
              <circle cx="259" cy="72" r="33" fill="#fff"/>
              <path d="M283 96L308 121" strokeWidth="9"/>
              <path d="M243 65H275M243 78H265" stroke="#19a099"/>
            </g>
          </svg>
          <span>Human oversight</span>
        </div>
        <div>
          <svg viewBox="360 0 180 170" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
            <circle cx="450" cy="84" r="67" fill="url(#lilac)" stroke="#a396ee"/>
            <g stroke="#514bbb" fill="#dad6ff" strokeWidth="3.5">
              <circle cx="450" cy="61" r="21"/>
              <path d="M409 116C411 76 488 76 491 116Q450 133 409 116Z"/>
            </g>
            <circle cx="492" cy="120" r="26" fill="#e6faf5" stroke="#07817b"/>
            <path d="M480 120l8 8 16-18" stroke="#07817b" strokeWidth="5"/>
          </svg>
          <span>Decision authority</span>
        </div>
      </div>
    </figure>
  );
}

export default function HumanAiAccountabilityPage() {
  return (
    <div className={local.page}>
      <section className={local.split} aria-labelledby="accountability-title">
        <div>
          <Eyebrow>Human–AI Accountability</Eyebrow>
          <h1 id="accountability-title">Who answers for <em>AI-enabled work?</em></h1>
          <p className={local.lead}>We can delegate work to AI within agreed limits. People and organizations remain accountable for decisions and consequences.</p>
          <p className={local.note}><Link href="/doctrine">Governing Doctrine</Link> guides how responsibility and authority are assigned.</p>
        </div>
        <ParticipationRoles />
      </section>

      <section aria-labelledby="problem-title">
        <Eyebrow>Why accountability matters</Eyebrow>
        <h2 id="problem-title">Can people <em>challenge</em> AI-assisted decisions?</h2>
        <dl className={local.compare}>
          <div><dt>Human involvement</dt><dd>Was a review recorded?</dd></div>
          <div><dt>Meaningful oversight</dt><dd>Did the reviewer have the skills, information, time and authority to intervene effectively?</dd></div>
        </dl>
        <p className={local.takeaway}>A recorded review alone does not establish meaningful oversight.</p>
      </section>

      <section className={local.split} aria-labelledby="works-title">
        <div>
          <Eyebrow>Human authority</Eyebrow>
          <h2 id="works-title"><em>Who can act?</em> Who answers for the outcome?</h2>
        </div>
        <div>
          <dl className={local.rows}>
            <div><dt>Responsibility</dt><dd>Who must perform or review the work?</dd></div>
            <div><dt>Authority</dt><dd>Who can approve, restrict or stop it?</dd></div>
            <div><dt>Accountability</dt><dd>Who answers for the consequences?</dd></div>
            <div><dt>Oversight</dt><dd>Who can challenge and intervene?</dd></div>
          </dl>
          <p className={local.takeaway}>Technical access alone does not grant decision authority.</p>
        </div>
      </section>

      <section className={local.split} aria-labelledby="review-title">
        <div>
          <Eyebrow>Delegating work to AI</Eyebrow>
          <h2 id="review-title">Decide when <em>human review</em> is needed.</h2>
          <p className={local.lead}>AI can work within agreed limits. Match human oversight to the potential consequences.</p>
        </div>
        <dl className={local.actions}>
          <div><dt>Delegate</dt><dd>Specify what AI may do.</dd></div>
          <div><dt>Review</dt><dd>Assess the work and evidence.</dd></div>
          <div><dt>Intervene</dt><dd>Challenge, restrict or stop work.</dd></div>
          <div><dt>Correct</dt><dd>Fix problems and check the result.</dd></div>
        </dl>
      </section>

      <section className={local.split} aria-labelledby="evidence-title">
        <div>
          <Eyebrow>Accountability over time</Eyebrow>
          <h2 id="evidence-title">Can you show <em>who acted</em> and why?</h2>
          <p className={local.lead}>Revisit responsibilities when major changes affect the work.</p>
        </div>
        <div>
          <ol className={local.questions}>
            <li>Who made the decision, under what authority, and why?</li>
            <li>What evidence informed the decision?</li>
            <li>Who challenged or changed it, if anyone?</li>
            <li>Who verified any correction?</li>
          </ol>
          <details>
            <summary>What evidence is sufficient?</summary>
            <p>Did the control exist?<br />Did it operate?<br />Did people carry out their assigned duties?</p>
          </details>
        </div>
      </section>

      <section className={local.practice} aria-labelledby="practice-title">
        <Eyebrow>ShiftBy in practice</Eyebrow>
        <h2 id="practice-title">Where people <em>make the decision.</em></h2>
        <p className={local.lead}>At ShiftBy, AI helps review knowledge and draft articles.</p>
        <div className={local.evidence}>
          <Evidence kind="knowledge" />
          <Evidence kind="publication" />
        </div>
        <p className={local.takeaway}>Passing AI checks alone does not authorize publication.</p>
        <p className={local.note}>ContentStudio is a separately governed extension outside Inspiral’s core. <a href="https://inspiral.dev/human-ai-accountability" target="_blank" rel="noreferrer">See Human–AI Accountability in Inspiral ↗</a></p>
      </section>

      <section aria-labelledby="cta-title">
        <Eyebrow>Enterprise Understanding</Eyebrow>
        <h2 id="cta-title">Three capabilities <em>working together.</em></h2>
        <p className={local.lead}>Human–AI Accountability applies across both Organizational Memory and Bounded AI.</p>
        <nav aria-label="Capabilities" className={local.cards}>
          <Link href="/capabilities/organizational-memory">
            <h3>Organizational Memory</h3>
            <p>Preserve knowledge and context as people and roles change.</p>
            <span>View capability →</span>
          </Link>
          <Link href="/capabilities/bounded-ai">
            <h3>Bounded AI</h3>
            <p>Keep AI tasks, agents and workflows within agreed limits.</p>
            <span>View capability →</span>
          </Link>
          <div aria-current="page">
            <h3>Human–AI Accountability</h3>
            <p>Keep responsibility, authority and oversight clear.</p>
            <span>Current capability</span>
          </div>
        </nav>
        <RelatedLinks current="human-ai-accountability" />
        <a className={local.service} href="/services#ai-governance-quality-architecture">Explore AI Governance &amp; Quality Architecture&nbsp;→</a>
      </section>
    </div>
  );
}
