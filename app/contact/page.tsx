import Link from "next/link";
import { Suspense } from "react";

import { ContactActions } from "@/components/contact/ContactIntent";
import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";
import { getResourceSummaries } from "@/lib/resource-index";

import styles from "./page.module.css";

export const metadata = getPageMetadata(pageMetadataEntries.contact);

const bookingUrl = "https://outlook.office.com/book/ShiftbySGBookingPage@shiftby.sg/?ismsaljsauthenabled";

function ContactActionsFallback() {
  return <div className={styles.actions} id="contact-options">
    <a className={styles.primary} href={bookingUrl} target="_blank" rel="noopener noreferrer" aria-label="Book a 30-minute call in Outlook, opens in a new tab">Book a 30-minute call&nbsp;<span aria-hidden="true">↗</span></a>
    <a className={styles.emailAction} href="mailto:anandakrishnam@shiftby.sg">Email Ananda&nbsp;<span aria-hidden="true">→</span></a>
    <a className={styles.emailAddress} href="mailto:anandakrishnam@shiftby.sg">anandakrishnam@shiftby.sg</a>
    <p className={styles.reminder}>Please leave out confidential details and internal documents.</p>
  </div>;
}

export default function ContactPage() {
  const articleTitles = getResourceSummaries().map((article) => ({ title: article.title, slug: article.slug }));

  return <div className={styles.page}>
    <section className={styles.hero} aria-labelledby="contact-title">
      <div className={styles.heroCopy}>
        <p className={styles.kicker}>Contact ShiftBy</p>
        <h1 id="contact-title">Discuss your business needs <span>with Ananda.</span></h1>
        <div className={styles.founder}>
          <p className={styles.founderName}><Link href="/about">Ananda Krishna Marri</Link></p>
          <p className={styles.role}>Founder &amp; Principal Advisor</p>
        </div>
        <p className={styles.lead}>Bring one question about an existing design or a new requirement.</p>
      </div>
      <Suspense fallback={<ContactActionsFallback />}>
        <ContactActions articleTitles={articleTitles} />
      </Suspense>
    </section>

    <section className={styles.section} aria-labelledby="call-title">
      <div>
        <p className={styles.kicker}>First conversation</p>
        <h2 id="call-title">What happens on the call?</h2>
      </div>
      <div className={styles.sectionCopy}>
        <p>You and Ananda will clarify the decision, identify what needs attention and discuss whether ShiftBy can help.</p>
        <p><strong>Together, you can decide on a practical next step.</strong></p>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="services-title">
      <div>
        <p className={styles.kicker}>Three services</p>
        <h2 id="services-title">Where do you need help?</h2>
      </div>
      <div className={styles.serviceRows}>
        <div><h3>Which knowledge can your people and AI rely on?</h3><Link href="/services#enterprise-knowledge-context-architecture">Enterprise Knowledge &amp; Context Architecture&nbsp;<span aria-hidden="true">→</span></Link></div>
        <div><h3>How should AI agents work with your systems and people?</h3><Link href="/services#ai-agentic-solution-architecture">AI &amp; Agentic Solution Architecture&nbsp;<span aria-hidden="true">→</span></Link></div>
        <div><h3>Who can authorize AI actions, and how is quality assessed?</h3><Link href="/services#ai-governance-quality-architecture">AI Governance &amp; Quality Architecture&nbsp;<span aria-hidden="true">→</span></Link></div>
      </div>
    </section>

    <section className={styles.bottom} aria-label="Other contact information">
      <details className={styles.channels}>
        <summary>Other ways to reach Ananda <span aria-hidden="true">⌄</span></summary>
        <ul>
          <li><a href="https://www.linkedin.com/in/anandakrishnam/" target="_blank" rel="noopener noreferrer">LinkedIn&nbsp;<span aria-hidden="true">↗</span></a></li>
          <li><a href="tel:+6597517794">Phone: +65 9751 7794</a></li>
          <li><a href="https://wa.me/6597517794" target="_blank" rel="noopener noreferrer">WhatsApp&nbsp;<span aria-hidden="true">↗</span></a></li>
          <li><a href="https://t.me/anandakrishnam" target="_blank" rel="noopener noreferrer">Telegram&nbsp;<span aria-hidden="true">↗</span></a></li>
        </ul>
      </details>
      <div className={styles.company}>
        <h2>Company details</h2>
        <div className={styles.companyCopy}>
          <p>ShiftBy Pte. Ltd. · UEN 202426424E</p>
          <p>2 Venture Drive, #19-18, Vision Exchange, Singapore 608526</p>
          <Link href="/ai-policy">AI Policy&nbsp;<span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  </div>;
}
