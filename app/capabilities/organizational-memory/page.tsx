import Link from "next/link";
import type { Metadata } from "next";

import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";

import styles from "./organizational-memory.module.css";

export const metadata: Metadata = getPageMetadata(pageMetadataEntries.organizationalMemory);

function Eyebrow({ children }: { children: string }) {
  return <p className={styles.eyebrow}>{children}<span aria-hidden="true" /></p>;
}

function ContinuityIllustration() {
  return (
    <svg className={styles.illustration} viewBox="0 0 360 190" role="img" aria-label="Original context, what changed, and still applicable">
      <defs>
        <linearGradient id="memoryPaper" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#dcf7f4" /></linearGradient>
        <linearGradient id="memoryLavender" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#ebe8ff" /></linearGradient>
      </defs>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M86 70h48m-4 0 8-5m-8 5 8 5M212 70h48m-4 0 8-5m-8 5 8 5" stroke="#514bbb" strokeWidth="2" />
        <circle cx="92" cy="70" r="4" fill="#087874" stroke="none" /><circle cx="218" cy="70" r="4" fill="#514bbb" stroke="none" />
        <g transform="translate(12 15) skewX(-7)"><rect width="78" height="106" rx="6" fill="url(#memoryPaper)" stroke="#52b5af" strokeWidth="1.5" /><path d="M12 17h34M12 30h54M12 43h54M12 56h54M12 69h54M12 82h35" stroke="#81c9c6" strokeWidth="2" /><path d="M11 43h61v10H11z" fill="#83ded3" stroke="none" /></g>
        <g transform="translate(138 15) skewX(-7)"><rect width="78" height="106" rx="6" fill="url(#memoryLavender)" stroke="#988aff" strokeWidth="1.5" /><path d="M12 17h34M12 30h54M12 43h54M12 56h54M12 69h54M12 82h35" stroke="#bcb3f6" strokeWidth="2" /><path d="M11 43h61v10H11zM11 43h61M11 56h34" fill="#c4b3ff" stroke="#514bbb" strokeWidth="2" /></g>
        <g transform="translate(264 15) skewX(-7)"><rect width="78" height="106" rx="6" fill="url(#memoryLavender)" stroke="#988aff" strokeWidth="1.5" /><path d="M12 17h34M12 30h54M12 43h54" stroke="#bcb3f6" strokeWidth="2" /><circle cx="38" cy="72" r="21" fill="#f9f8ff" stroke="#514bbb" strokeWidth="2" /><path d="M53 87l17 17" stroke="#514bbb" strokeWidth="5" /><text x="38" y="80" fill="#514bbb" stroke="none" textAnchor="middle" fontSize="24" fontWeight="700">?</text></g>
      </g>
      <g fill="#59616d" fontFamily="var(--font-body), sans-serif" fontSize="13" textAnchor="middle"><text x="51" y="157">Original context</text><text x="177" y="157">What changed</text><text x="303" y="157">Still applicable?</text></g>
    </svg>
  );
}

export default function OrganizationalMemoryPage() {
  return (
    <div className={styles.page}>
      <section className={`${styles.section} ${styles.hero}`} aria-labelledby="memory-title">
        <div className={styles.heroCopy}><Eyebrow>Organizational Memory</Eyebrow><h1 id="memory-title">Which knowledge <span>can you still rely on?</span></h1><p>Organizational Memory helps people and AI recover earlier knowledge, the evidence behind it and the conditions that determine whether it still applies.</p></div>
        <ContinuityIllustration />
      </section>
      <section className={styles.section} aria-labelledby="problem-title"><div className={styles.split}><div><Eyebrow>The business problem</Eyebrow><h2 id="problem-title">The procedure survived. Its purpose got lost.</h2></div><div className={styles.copy}><p>A new supplier takes over. The team inherits a manual check that adds a day to each order. Nobody knows whether it covered a temporary fault or a risk that still exists.</p><p>An AI assistant can find the instructions. The team still needs the reason before it can safely remove the check.</p></div></div></section>
      <section className={styles.section} aria-labelledby="works-title"><div className={styles.split}><div><Eyebrow>How it works</Eyebrow><h2 id="works-title">Keep the history. Recheck before reuse.</h2><p className={styles.lead}>Authorized people decide whether to confirm, restrict or reconsider its use.</p><p className={styles.boundary}>Organizational Memory preserves context and uncertainty. It does not approve meaning, assign accountability or guarantee that recovered knowledge fits every use.</p></div><ol className={styles.steps}><li><strong>Preserve context</strong><span>Connect knowledge to its sources, evidence, assumptions and exceptions. Keep current, historical, provisional, disputed, superseded, reconstructed and unresolved states distinct.</span></li><li><strong>Track change</strong><span>Distinguish what was originally recorded from later interpretations, revisions and unresolved questions.</span></li><li><strong>Revalidate before reuse</strong><span>Check whether changes in evidence, assumptions, authority, dependencies or operating conditions affect how the knowledge can be reused.</span></li></ol></div></section>
      <section className={styles.section} aria-labelledby="practice-title"><div className={styles.split}><div><Eyebrow>In practice</Eyebrow><h2 id="practice-title">Which policy covered the request?</h2><p className={styles.lead}>This organization uses the date a request arrives to determine which policy applies.</p></div><div className={styles.example}><p className={styles.exampleTitle}>Illustrative example · A policy exception</p><dl><div><dt>28 June</dt><dd>Request received</dd></div><div><dt>1 July</dt><dd>Revised policy takes effect</dd></div><div><dt>3 July</dt><dd>Request reviewed</dd></div></dl><p className={styles.answer}>The earlier policy applies, subject to reviewer confirmation.</p><p>The request arrived before the revision took effect. The reviewer confirms the applicable policy and checks for exceptions.</p></div></div></section>
      <section className={styles.section} aria-labelledby="evidence-title"><div className={styles.split}><div><Eyebrow>Evidence to ask for</Eyebrow><h2 id="evidence-title">Can a new team verify the history?</h2><p className={styles.lead}>Give a past case to someone unfamiliar with it. Ask them four questions.</p></div><ul className={styles.questions}><li>Which source and version applied?</li><li>What was known at the time?</li><li>What changed or remains uncertain?</li><li>Can the knowledge still be reused?</li></ul></div></section>
      <section className={styles.cta} aria-labelledby="cta-title"><div><h2 id="cta-title">Review a knowledge handover.</h2><p>Our Enterprise Knowledge &amp; Context Architecture service helps you design how knowledge is connected, kept current and reused across people and AI systems.</p></div><Link href="/services#enterprise-knowledge-context-architecture">Explore the service <span aria-hidden="true">→</span></Link></section>
    </div>
  );
}

