import Link from "next/link";
import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";
import styles from "./business-value.module.css";

export const metadata = getPageMetadata(pageMetadataEntries.businessValue);

function PolicyIllustration() {
  return <div className={styles.illustration} role="img" aria-label="An earlier review and a new request connect to the same policy record">
    <svg className={styles.connectors} viewBox="0 0 500 180" preserveAspectRatio="none" aria-hidden="true"><path d="M120 110 C170 110 175 75 215 75 M285 75 C325 75 330 110 380 110" /></svg>
    <svg className={styles.compactConnectors} viewBox="0 0 500 310" preserveAspectRatio="none" aria-hidden="true"><path d="M250 55 C250 115 125 110 125 160 M250 55 C250 115 375 110 375 160" /></svg>
    <div className={styles.sheet}><i /><i /><i /><i /></div>
    <div className={styles.record}><span aria-hidden="true" className={styles.knowledgeSymbol}>⌁</span><span>Policy record</span></div>
    <div className={styles.sheet}><i /><i /><i /><i /></div>
    <span>Earlier review</span><span /><span>New request</span>
  </div>;
}

export default function BusinessValuePage() {
  return <div className={styles.page}>
    <section className={`${styles.section} ${styles.hero}`}>
      <div><p className={styles.kicker}>Business Value</p><h1>Could your team spend less time <span>redoing work?</span></h1><p>ShiftBy helps teams identify which evidence from earlier decisions they can reuse and what they need to check again.</p><a href="#policy-example">See a policy review example&nbsp;↓</a></div>
      <PolicyIllustration />
    </section>
    <section className={styles.section} id="policy-example"><div><p className={styles.kicker}>Illustrative example</p><h2>The approval is on file. Why was it granted?</h2><p>A second supplier requests the same exception. The earlier approval is easy to find, but its conditions are buried in email.</p></div><div className={styles.panel}><h3>What the reviewer finds</h3><ul><li>The original policy allowed a temporary exception.</li><li>The first supplier had an interim safeguard.</li><li>The new supplier has yet to show an equivalent safeguard.</li></ul><strong>The reviewer checks the current policy and asks for evidence of the missing safeguard.</strong></div></section>
    <section className={styles.section}><div><p className={styles.kicker}>Four ways to assess value</p><h2>What could improve in the next review?</h2></div><div className={styles.rows}><article><h3>Preserve prior work</h3><p>Keep the policy version, evidence and reasoning together for the next reviewer.</p></article><article><h3>Reduce repeat effort</h3><p>Ask for missing evidence without retracing the entire case.</p></article><article><h3>Keep decisions accountable</h3><p>Identify who may approve the exception and what they must check.</p></article><article><h3>Spot a recurring problem</h3><p>Look for conditions that suppliers repeatedly misunderstand.</p></article></div></section>
    <section className={styles.section}><div><p className={styles.kicker}>Illustrative example</p><h2>Could clearer guidance prevent repeat requests?</h2><p>A policy owner could compare similar requests to see whether suppliers repeatedly misunderstand the same requirement.</p></div><div className={styles.panel}><h3>Policy exception</h3><dl className={styles.branches}><div><dt>The reviewer asks</dt><dd>Is the safeguard in place?</dd></div><div><dt>The policy owner asks</dt><dd>Is the requirement clear?</dd></div></dl></div></section>
    <section className={styles.section}><div><p className={styles.kicker}>Inside ShiftBy</p><h2>How we reuse research at ShiftBy</h2><p>We use Inspiral to connect research findings to their sources. The same findings support AI-assisted research and article development in ContentStudio.</p></div><div><div className={styles.panel}><h3>The same research supported several article proposals.</h3><p>Our December 2026 records demonstrate reuse. They do not establish time or cost savings.</p></div><Link className={styles.belowLink} href="/resources/when-ai-enabled-work-goes-wrong-who-can-act-and-on-what-evidence">Read an example of our published work&nbsp;→</Link></div></section>
    <section className={styles.section}><div><p className={styles.kicker}>Assessing value</p><h2>Would reuse justify the cost?</h2><p>Compare similar reviews with and without the proposed changes. Include existing reuse in both and apply the same quality and approval requirements.</p></div><div className={styles.rows}><article><h3>Time</h3><p>Finding evidence, reviewing it and correcting mistakes.</p></article><article><h3>Quality and accountability</h3><p>Missed conditions, reopened cases and unclear ownership.</p></article><article><h3>Cost</h3><p>Setup, operations and keeping evidence current.</p></article><div className={styles.panel}><h3>When to expand</h3><p>Expand only when the benefits justify the costs and reviews continue to meet your standards.</p></div></div></section>
    <section className={styles.section}><div><p className={styles.kicker}>Common questions</p><h2>Before you test reuse</h2></div><div className={styles.faq}>{[["When is this worth investigating?","When teams repeatedly revisit similar decisions and cannot readily recover their evidence and conditions."],["Would we need to replace our systems?","A focused assessment can start with existing records and systems."],["Can AI grant the next exception?","The authorized person decides. AI can help assemble evidence for review within defined limits."],["Does publishing more articles mean we learned more?","Article count alone does not establish learning or decision quality."],["How much could we save?","Compare similar cases and measure time, quality and cost before estimating savings."]].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
    <section className={`${styles.section} ${styles.cta}`}><div><p className={styles.kicker}>Let’s talk</p><h2>Which decision keeps coming back?</h2></div><div><p>Tell us where your team spends time retracing earlier work. We can help identify the evidence worth keeping, the role AI could play and who needs to decide. Leave out confidential details.</p><div className={styles.actions}><Link className={styles.button} href="/contact?topic=business-value">Discuss your requirement →</Link><Link href="/services">Explore our services →</Link></div></div></section>
  </div>;
}
