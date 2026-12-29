"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "@/app/contact/page.module.css";

const bookingUrl = "https://outlook.office.com/book/ShiftbySGBookingPage@shiftby.sg/?ismsaljsauthenabled";
const services = [
  { id: "enterprise-knowledge-context-architecture", title: "Enterprise Knowledge & Context Architecture", aliases: ["organizational-memory", "ai-knowledge-context-architecture", "rag-retrieval-assessment"] },
  { id: "ai-agentic-solution-architecture", title: "AI & Agentic Solution Architecture", aliases: ["bounded-ai", "ai-task-agent-workflow-advisory"] },
  { id: "ai-governance-quality-architecture", title: "AI Governance & Quality Architecture", aliases: ["human-ai-accountability", "ai-governance-human-oversight", "ai-assurance-evidence-review", "ai-security-red-teaming", "ai-evaluation-reliability"] }
] as const;
const capabilities: Record<string, string> = {
  "organizational-memory": "Organizational Memory",
  "bounded-ai": "Bounded AI",
  "human-ai-accountability": "Human–AI Accountability"
};
const pageTopics: Record<string, string> = {
  "business-value": "Business Value"
};

type ArticleTitle = { title: string; slug: string };

export function ContactActions({ articleTitles }: { articleTitles: ArticleTitle[] }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [changing, setChanging] = useState(false);
  const emailActionRef = useRef<HTMLAnchorElement>(null);
  const changeButtonRef = useRef<HTMLButtonElement>(null);
  const focusEmailAfterClear = useRef(false);
  const focusChangeAfterSelection = useRef(false);
  const service = searchParams.get("service");
  const capability = searchParams.get("capability");
  const topic = searchParams.get("topic");
  const selectedService = services.find((item) => item.id === service || item.aliases.some((alias) => alias === service));
  const article = articleTitles.find((item) => item.title === topic || item.slug === topic);
  const title = selectedService?.title ?? (capability ? capabilities[capability] : undefined) ?? article?.title ?? (topic ? pageTopics[topic] : undefined);
  const emailUrl = title
    ? `mailto:anandakrishnam@shiftby.sg?subject=${encodeURIComponent(`ShiftBy enquiry — ${title}`)}`
    : "mailto:anandakrishnam@shiftby.sg";

  useEffect(() => {
    if (!title && focusEmailAfterClear.current) {
      emailActionRef.current?.focus();
      focusEmailAfterClear.current = false;
    }
    if (title && !changing && focusChangeAfterSelection.current) {
      changeButtonRef.current?.focus();
      focusChangeAfterSelection.current = false;
    }
  }, [title, changing]);

  const choose = (id: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("service"); params.delete("capability"); params.delete("topic");
    if (id) params.set("service", id);
    if (id) focusChangeAfterSelection.current = true;
    else focusEmailAfterClear.current = true;
    router.push(`${pathname}${params.size ? `?${params}` : ""}#contact-options`, { scroll: false });
    setChanging(false);
  };

  return <div className={styles.actions} id="contact-options">
    <a className={styles.primary} href={bookingUrl} target="_blank" rel="noopener noreferrer" aria-label="Book a 30-minute call in Outlook, opens in a new tab">Book a 30-minute call&nbsp;<span aria-hidden="true">↗</span></a>
    <a ref={emailActionRef} className={styles.emailAction} href={emailUrl}>Email Ananda&nbsp;<span aria-hidden="true">→</span></a>
    <a className={styles.emailAddress} href={emailUrl}>anandakrishnam@shiftby.sg</a>
    <p className={styles.reminder}>Please leave out confidential details and internal documents.</p>
    <div className={styles.intent}>
      {title && <>
        <p className={styles.intentLabel}>Enquiry topic</p>
        <p className={styles.intentTitle} aria-live="polite">{title}</p>
      </>}
      <div className={styles.intentControls}>
        <button ref={changeButtonRef} type="button" aria-expanded={changing} aria-controls={changing ? "contact-topic-picker" : undefined} onClick={() => setChanging((value) => !value)}>{title ? "Change" : "Add an email topic (optional)"}</button>
        {title && <button type="button" onClick={() => choose("")}>Clear</button>}
      </div>
      {changing ? <div id="contact-topic-picker" className={styles.picker}>
        <label htmlFor="contact-service-choice">Choose an enquiry topic</label>
        <select id="contact-service-choice" defaultValue="" onChange={(event) => choose(event.target.value === "none" ? "" : event.target.value)}>
          <option value="">Choose a service</option>
          {services.map((item) => <option value={item.id} key={item.id}>{item.title}</option>)}
          {title && <option value="none">No selected topic</option>}
        </select>
      </div> : null}
      {title && <p className={styles.contextNote}>The email subject includes this topic and can be edited. Booking opens Outlook separately; you can mention the topic there.</p>}
    </div>
  </div>;
}
