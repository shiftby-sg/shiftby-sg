import InspiralIllustration from "./inspiral-illustration";
import WorkflowEvidence from "./workflow-evidence";
import Link from "next/link";
import styles from "./ai-in-practice.module.css";

const icons = {
  idea: "M9 17h6M10 21h4M9 14c0-3-3-3-3-7a6 6 0 0 1 12 0c0 4-3 4-3 7Z",
  product: "M2 4h20v16H2zM2 9h20M9 9v11M5 6.5h1",
  file: "M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h4",
  draft: "M3 21l1-5L17 3l4 4L8 20zM14 6l4 4M13 21h8",
  person: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 7 0 0 1 16 0",
};

type Step = [keyof typeof icons, string, string?];

function Path({ steps }: { steps: Step[] }) {
  return (
    <ol className={styles.path}>
      {steps.map(([icon, title, detail]) => (
        <li key={title}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d={icons[icon]} />
          </svg>
          <div><h3>{title}</h3>{detail && <p>{detail}</p>}</div>
        </li>
      ))}
    </ol>
  );
}


export default function AIInPracticeContent() {
  return (
    <div className={styles.page}>
      <section aria-labelledby="practice-title">
        <div>
          <p className={styles.eyebrow}>AI in practice</p>
          <h1 id="practice-title">We use AI <em>across our business.</em></h1>
          <p>Our use of AI follows defined policies and standards. People review the work and remain accountable for decisions.</p>
          <Link className={styles.action} href="/governance">Governance by Design →</Link>
        </div>
        <div className={styles.uses}>
          <h2 className={styles.eyebrow}>Examples of how we use AI</h2>
          <Path steps={[
            ["idea", "Develop ideas and capabilities"],
            ["product", "Build and improve products"],
            ["person", "Support everyday work"]
          ]} />
        </div>
      </section>

      <section className={styles.inspiral} aria-labelledby="inspiral-title">
        <div>
          <p className={styles.eyebrow}>ShiftBy and Inspiral</p>
          <h2 id="inspiral-title">We use <em>what we build.</em></h2>
          <p>We built Inspiral around ShiftBy’s capabilities and governance standards. It helps us reuse qualified knowledge to answer questions and prepare articles for ShiftBy.sg.</p>
          <a className={styles.action} href="https://inspiral.dev/use-cases/shiftby">Explore Inspiral ↗</a>
        </div>
        <InspiralIllustration />
      </section>

      <section aria-labelledby="openai-title">
        <div>
          <p className={styles.eyebrow}>OpenAI</p>
          <h2 id="openai-title">How we build and run <em>Inspiral with OpenAI.</em></h2>
          <p>AI helps us develop ideas, build software and prepare articles.</p>
          <Link className={styles.action} href="/how-shiftby-uses-openai">How ShiftBy uses OpenAI →</Link>
        </div>
        <div>
          <Path steps={[
            ["idea", "ChatGPT", "We explore ideas and develop capabilities."],
            ["draft", "Codex", "We build, test and improve software."],
            ["file", "OpenAI models", "Inspiral’s ContentStudio drafts articles and checks claims against sources."]
          ]} />
          <p className={styles.boundary}>These activities use only ShiftBy’s own information.</p>
        </div>
      </section>

      <section aria-labelledby="work-title">
        <div>
          <p className={styles.eyebrow}>Microsoft 365</p>
          <h2 id="work-title">AI supports our <em>everyday work.</em></h2>
          <p>Microsoft 365 Copilot helps us follow up after meetings.</p>
        </div>
        <figure className={styles.example}>
          <figcaption>Meeting follow-up</figcaption>
          <Path steps={[
            ["file", "Meeting notes", "We use only agreed information."],
            ["draft", "Copilot", "Drafts a summary and next steps."],
            ["person", "Human review", "We check and approve the summary before sending it."]
          ]} />
          <p className={styles.boundary}>
            <strong>Client information stays in Microsoft 365.</strong>
            We use Copilot for client work only with the client’s agreement.
            <Link href="/ai-policy">AI Policy →</Link>
          </p>
        </figure>
      </section>

      <section aria-labelledby="governance-title">
        <div>
          <p className={styles.eyebrow}>Governance by Design</p>
          <h2 id="governance-title">People delegate. <em>People remain accountable.</em></h2>
          <p>We define which tasks AI can perform, what information it can use and when human review or approval is required.</p>
          <Link className={styles.action} href="/governance">Explore Governance by Design →</Link>
        </div>
        <div>
          <p className={styles.eyebrow}>Two article review outcomes</p>
          <div className={styles.hold}><h3>Publication on hold</h3><p>ContentStudio’s source check flagged an issue for review.</p></div>
          <div className={styles.ready}><h3>Awaiting human approval</h3><p>Six quality checks passed. An editor decides whether to publish.</p></div>
          <WorkflowEvidence />
        </div>
      </section>

      <section aria-labelledby="next-title">
        <div>
          <p className={styles.eyebrow}>Your business</p>
          <h2 id="next-title">Where could AI add value to <em>your business?</em></h2>
          <p>Let’s explore how your organisation can use its knowledge and AI to improve decisions, work more effectively and retain clear accountability.</p>
          <Link className={styles.contact} href="/contact">Discuss your business needs →</Link>
        </div>
        <nav className={styles.links} aria-label="Related pages">
          <Link href="/business-value">Business Value</Link>
          <Link href="/governance">Governance by Design</Link>
        </nav>
      </section>
    </div>
  );
}
