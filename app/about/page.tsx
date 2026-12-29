import Link from "next/link";
import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";
import styles from "./about.module.css";

export const metadata = getPageMetadata(pageMetadataEntries.about);

export default function AboutPage() {
  return <div className={styles.page}>
    <section className={styles.hero}>
      <div>
        <p className={styles.kicker}>About ShiftBy</p>
        <h1>Ananda Krishna <span>Marri</span></h1>
        <p className={styles.role}>Founder &amp; Principal Advisor, ShiftBy</p>
        <a className={styles.profileLink} href="https://www.linkedin.com/in/anandakrishnam/" target="_blank" rel="noopener noreferrer" aria-label="Ananda Krishna Marri on LinkedIn, opens in a new tab">LinkedIn <span aria-hidden="true">↗</span></a>
      </div>
      <div className={styles.heroCopy}>
        <p>Ananda brings <strong>more than 20 years in enterprise technology</strong>, including leadership roles at Johnson &amp; Johnson Consumer Health and Kenvue.</p>
        <p>He advises organizations on enterprise knowledge, AI architecture and human accountability.</p>
        <Link href="/contact">Talk with Ananda <span aria-hidden="true">→</span></Link>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="experience-title">
      <div>
        <p className={styles.kicker}>Enterprise experience</p>
        <h2 id="experience-title">Experience across technology, data and risk.</h2>
        <p>Ananda has led initiatives in supply chain, research and development, data platforms and operational cybersecurity across Asia Pacific.</p>
      </div>
      <div>
        <article className={styles.example}>
          <h3>Setting risk priorities</h3>
          <p>Ananda led a cyber risk assessment across seven plants and ten warehouses. The manufacturing operations director accepted a three-year plan to address the highest-priority risks.</p>
        </article>
        <p className={styles.credential}><strong>Master of Technology in IT Leadership</strong><br />National University of Singapore</p>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="approach-title">
      <div>
        <p className={styles.kicker}>Advisory approach</p>
        <h2 id="approach-title">Start with one decision your team faces.</h2>
        <p>For example, can an AI agent recommend a policy exception when a required record is missing?</p>
      </div>
      <dl className={styles.steps}>
        <div><dt>Bring</dt><dd>The policy, a sample request and the current approval process.</dd></div>
        <div><dt>Work through</dt><dd>What the agent may recommend, when it must pause and who can authorize an exception.</dd></div>
      </dl>
    </section>

    <section className={styles.section} aria-labelledby="practice-title">
      <div>
        <p className={styles.kicker}>In practice</p>
        <h2 id="practice-title">Building governance into AI systems.</h2>
        <p>Ananda designed and implemented Inspiral, ShiftBy’s reference architecture for enterprise knowledge and governed AI execution.</p>
        <p>It connects source evidence, defined AI tasks, validation checks and human decision points.</p>
      </div>
      <div className={styles.practice}>
        <div className={styles.flow} role="img" aria-label="Source evidence connects to AI task and checks, then to a human decision">
          <svg viewBox="0 0 540 160" className={styles.flowArt} aria-hidden="true">
            <path d="M125 80H205M335 80H410" fill="none" stroke="#514bbb" strokeWidth="2"/>
            <g fill="#e3f9f7" stroke="#28aaa4" strokeWidth="2">
              <path d="M38 20H137Q145 20 143 28L125 132Q124 139 116 139H20Q13 139 15 131L33 28Q34 20 38 20Z"/>
            </g>
            <path d="M48 41H109M45 56H123M40 100H111M38 115H96" stroke="#65bfb9" strokeWidth="3"/>
            <path d="M41 78H119" stroke="#92e0d7" strokeWidth="16"/>
            <path d="M45 78H112" stroke="#087972" strokeWidth="3"/>
            <path d="M270 12L333 35V76Q329 121 270 149Q211 121 207 76V35Z" fill="#f2edff" stroke="#aa95fe" strokeWidth="2"/>
            <path d="M236 78L258 99L304 55" fill="none" stroke="#514bbb" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="455" cy="78" r="63" fill="#f3efff" stroke="#aa95fe" strokeWidth="2"/>
            <circle cx="455" cy="59" r="20" fill="#dad6ff" stroke="#514bbb" strokeWidth="3"/>
            <path d="M415 111Q420 82 455 82Q490 82 495 111Q455 129 415 111Z" fill="#dad6ff" stroke="#514bbb" strokeWidth="3"/>
            <circle cx="494" cy="118" r="25" fill="#e6faf5" stroke="#07817b" strokeWidth="2"/>
            <path d="M482 118L490 126L506 108" fill="none" stroke="#07817b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div className={styles.flowLabels}><b>Source evidence</b><b>AI task &amp; checks</b><b>Human decision</b></div>
        </div>
        <p>ShiftBy uses ContentStudio to apply these controls to its own article development.</p>
        <Link href="/#inspiral-in-practice">See how ShiftBy uses Inspiral <span aria-hidden="true">→</span></Link>
      </div>
    </section>

    <section className={styles.cta}>
      <div><p className={styles.kicker}>Let’s talk</p><h2>What decision are you working through?</h2>
        <p>Bring one question to an introductory call with Ananda. Together, you can identify what needs clarifying and whether ShiftBy can help.</p></div>
      <div className={styles.actions}><Link className={styles.primary} href="/contact">Talk with Ananda <span aria-hidden="true">→</span></Link><Link href="/perspective">Read ShiftBy’s perspective <span aria-hidden="true">→</span></Link></div>
    </section>
  </div>;
}
