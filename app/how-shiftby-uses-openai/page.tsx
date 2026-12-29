import PassageDiagram from "@/components/passage-diagram";
import Link from "next/link";
import OverviewPlayer from "./overview-player";
import type { Metadata } from "next";

import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";

import ProductViews from "./product-views";
import GovernanceEvidence from "./governance-evidence";
import KnowledgeConversation from "./knowledge-conversation";
import styles from "./ai-in-practice.module.css";
import FocusAnchor, { SectionHistory } from "./focus-anchor";

export const metadata: Metadata = getPageMetadata(pageMetadataEntries.howShiftbyUsesOpenAI);

function Eyebrow({ children }: { children: string }) {
  return <p className={styles.eyebrow}>{children}</p>;
}

const outcomes = [
  {
    tool: "Codex",
    title: "Built Inspiral and ContentStudio",
    detail: "Codex helped us design the architecture, write code and test both products.",
    icon: "M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18",
  },
  {
    tool: "OpenAI API",
    title: "Published articles",
    detail: "ContentStudio drafts from our sources. A ShiftBy editor decides what to publish.",
    icon: "M5 3h14v18H5z M9 8h6M9 12h6M9 16h4",
  },
  {
    tool: "ChatGPT + Plugins",
    title: "Created five product videos",
    detail: "An overview and four demos show how Inspiral works.",
    icon: "M2 5h20v14H2z M10 9l5 3-5 3z",
  },
];

export default function AIInPracticePage() {
  return (
    <div className={styles.page}>
      <SectionHistory />
      <section className={styles.hero} aria-labelledby="practice-title">
        <div>
          <Eyebrow>How ShiftBy uses OpenAI</Eyebrow>
          <h1 id="practice-title" tabIndex={-1}>
            One founder.<br />
            Three capabilities. <span className={styles.violetText}>Two working products.</span>
          </h1>
          <p className={styles.heroIntro}>
            OpenAI helped ShiftBy’s founder turn enterprise challenges into software, published insights and videos.
          </p>
          <dl className={styles.capabilities} aria-label="Enterprise challenges and ShiftBy capabilities">
            <div><dt>Knowledge loss</dt><dd>Organizational Memory</dd></div>
            <div><dt>AI drift</dt><dd>Bounded AI</dd></div>
            <div><dt>Unclear accountability</dt><dd>Human–AI Accountability</dd></div>
          </dl>
        </div>
        <ol className={styles.outcomes} aria-label="What ShiftBy created with OpenAI">
          {outcomes.map(({ tool, title, detail, icon }) => (
            <li key={tool}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={icon} />
              </svg>
              <div>
                <span>{tool}</span>
                <strong>{title}</strong>
                <p>{detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <FocusAnchor className={styles.textLink} href="#governance-work" targetId="governance-work-title">See it in practice ↓</FocusAnchor>
      </section>

      <section className={`${styles.splitSection} ${styles.governanceWork}`} id="governance-work" aria-labelledby="governance-work-title">
        <div>
          <Eyebrow>ChatGPT Work + Spaces</Eyebrow>
          <h2 id="governance-work-title" tabIndex={-1}>From enterprise research to product design and governance.</h2>
          <p>ChatGPT helps us develop our three capabilities, design product architecture and interpret NIST AI RMF guidance.</p>
          <p>We keep designs, standards and plans in Spaces. ShiftBy decides what to adopt.</p>
        </div>
        <GovernanceEvidence />
        <Link className={`${styles.textLink} ${styles.governanceCta}`} href="/#governance">Explore governance →</Link>
      </section>

      <section className={`${styles.splitSection} ${styles.engineering}`} aria-labelledby="codex-title" id="engineering">
        <div>
          <Eyebrow>Engineering</Eyebrow>
          <h2 id="codex-title">One founder.<br />Two applications.<br />Built with Codex.</h2>
        </div>
        <figure className={styles.engineeringScope}>
          <dl className={styles.engineeringWork}>
            <div><dt>Applications</dt><dd>2</dd></div>
            <div><dt>Agentic workflows</dt><dd>6</dd></div>
            <div><dt>Conversational agents</dt><dd>2</dd></div>
            <div><dt>AI task families</dt><dd>42</dd></div>
          </dl>
          <figcaption>Engineering inventory · <time dateTime="2026-12-23">23 December 2026</time></figcaption>
        </figure>
        <div className={styles.engineeringDetail}>
          <p>We used Codex to design, build, review and test Inspiral and ContentStudio, from the semantic engine to conversational agents.</p>
          <p>ShiftBy decides what to release.</p>
          <a className={styles.engineeringLink} href="https://inspiral.dev/inside-inspiral">Explore Inside Inspiral <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className={`${styles.splitSection} ${styles.models}`} id="knowledge" aria-labelledby="knowledge-title">
        <div>
          <Eyebrow>OpenAI Models</Eyebrow>
          <h2 id="knowledge-title" tabIndex={-1}>From source material to published articles.</h2>
          <p>
            We use OpenAI models to draft articles and check claims against our sources. A ShiftBy editor decides what to publish.
          </p>
        </div>
        <ProductViews />
        <div className={styles.workflowDetails}>
          <details className={styles.disclosure}>
            <summary>How semantic validation works</summary>
            <p>
              Software checks the format. OpenAI models help assess whether the source supports
              the draft&apos;s claims. ContentStudio rechecks the draft after corrections. Checks using the same provider can miss the same mistake.
            </p>
          </details>
        </div>
      </section>

      <section className={`${styles.splitSection} ${styles.plugin}`} aria-labelledby="plugin-title" id="chatgpt-plugin">
        <div>
          <Eyebrow>ChatGPT plugin</Eyebrow>
          <h2 id="plugin-title" tabIndex={-1}>Ask ChatGPT. Explore our qualified knowledge.</h2>
          <p>We built a plugin that uses MCP to search Inspiral’s qualified knowledge clusters.</p>
          <p>MCP UI shows the conditions and sources behind ChatGPT’s answer.</p>
        </div>
        <KnowledgeConversation />
      </section>

      <section className={`${styles.splitSection} ${styles.videos}`} id="product-videos" aria-labelledby="videos-title">
        <div>
          <Eyebrow>ChatGPT Work + Plugins</Eyebrow>
          <h2 id="videos-title">One founder. Five videos.<br />Inspiral in action.</h2>
          <p>With ChatGPT Work, we made demos clients can watch on demand.</p>
          <p><strong>Product Design</strong> shaped the visuals.<br /><strong>Demo Videos</strong> helped plan each scene.<br /><strong>SmoothCapture</strong> helped us record, edit and narrate the demos.</p>
        </div>
        <div className={styles.videoLinks}>
          <OverviewPlayer />
          <span className={styles.inventory}>1 product overview · 4 demonstrations</span>
          <a className={styles.watch} href="https://inspiral.dev/overview">Watch Inspiral in action ↗</a>
          <a href="https://inspiral.dev/product-videos">Explore all four demonstrations ↗</a>
        </div>
      </section>

      <section className={`${styles.splitSection} ${styles.value}`} id="business-value" aria-labelledby="value-title">
        <div>
          <div className={styles.period}>
            <Eyebrow>Business value</Eyebrow>
            <span>15–23 Dec 2026</span>
          </div>
          <h2 id="value-title">22 review-ready articles.<br /><span className={styles.violetText}>16 published articles.</span></h2>
          <p>OpenAI models help us draft articles from research and check claims. A ShiftBy editor decides what to publish.</p>
        </div>
        <figure className={styles.valueFigure}>
          <PassageDiagram label="ShiftBy uses qualified knowledge from its sources to prepare a draft for review." />
          <figcaption aria-hidden="true"><span>Sources</span><span>Qualified knowledge</span><span>Review-ready draft</span></figcaption>
        </figure>
        <dl className={styles.valueMetrics}>
          <div>
            <dt><strong>Median workflow time</strong> From workflow start to a review-ready draft</dt>
            <dd>3m 14s</dd>
          </div>
          <div>
            <dt><strong>Of recorded AI tokens</strong> Used for assessment, grounding and correction</dt>
            <dd>73%</dd>
          </div>
        </dl>
        <small>ContentStudio · 4.11 million recorded tokens</small>
        <div className={styles.valueLinks}>
          <Link className={styles.textLink} href="/business-value"><span className={styles.fullLabel}>Explore business value →</span><span className={styles.shortLabel}>Business value →</span></Link>
          <Link className={styles.textLink} href="/insights/who-can-act-when-ai-goes-wrong"><span className={styles.fullLabel}>Read a published article →</span><span className={styles.shortLabel}>Read article →</span></Link>
        </div>
      </section>

      <section className={`${styles.splitSection} ${styles.closing}`} aria-labelledby="decision-title">
        <div>
          <Eyebrow>Your enterprise</Eyebrow>
          <h2 id="decision-title">Where could OpenAI help your business?</h2>
          <p>We used OpenAI models and Codex to build Inspiral and ContentStudio. We can help you choose a workflow, identify trusted sources and decide where people need to step in.</p>
        </div>
        <div className={styles.endLinks}><Link href="/services#enterprise-knowledge-context-architecture">Which sources can we rely on? →</Link><Link href="/services#ai-agentic-solution-architecture">When should an AI agent pause? →</Link><Link href="/services#ai-governance-quality-architecture">Who can approve an exception? →</Link><Link className={styles.primaryLink} href="/contact">Discuss your AI opportunity →</Link></div>
      </section>
    </div>
  );
}
