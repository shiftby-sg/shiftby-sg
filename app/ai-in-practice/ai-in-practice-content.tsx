"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import styles from "./ai-in-practice.module.css";

const sourceHash = "#sources";

export default function AIInPracticeContent() {
  const [sourceOpen, setSourceOpen] = useState(false);
  const [directEntry, setDirectEntry] = useState(false);
  const sourceTrigger = useRef<HTMLButtonElement>(null);
  const sourceHeading = useRef<HTMLHeadingElement>(null);
  const sourceDialog = useRef<HTMLDialogElement>(null);
  const restoreTrigger = useRef(false);

  useEffect(() => {
    const syncFromHash = () => {
      const open = window.location.hash === sourceHash;
      setDirectEntry(open && !window.history.state?.aiPracticeOrigin);
      setSourceOpen(open);
      if (!open && restoreTrigger.current) {
        restoreTrigger.current = false;
        window.setTimeout(() => sourceTrigger.current?.focus(), 0);
      }
    };
    syncFromHash();
    window.addEventListener("popstate", syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.removeEventListener("popstate", syncFromHash);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  useEffect(() => {
    if (sourceOpen) {
      sourceDialog.current?.showModal();
      sourceDialog.current?.querySelector<HTMLButtonElement>("button")?.focus();
    } else if (sourceDialog.current?.open) {
      sourceDialog.current.close();
    }
  }, [sourceOpen]);

  const openSources = () => {
    window.history.pushState({ aiPracticeOrigin: true }, "", sourceHash);
    setDirectEntry(false);
    setSourceOpen(true);
  };

  const closeSources = () => {
    if (window.history.state?.aiPracticeOrigin) {
      restoreTrigger.current = true;
      window.history.back();
      return;
    }
    window.history.replaceState({}, "", window.location.pathname);
    setSourceOpen(false);
    window.setTimeout(() => sourceHeading.current?.focus(), 0);
  };

  const onDialogCancel = (event: React.SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    closeSources();
  };

  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="practice-title">
        <div className={styles.eyebrow}>AI in practice</div>
        <h1 id="practice-title">How ShiftBy uses OpenAI</h1>
        <p>
          We build software, develop source-grounded knowledge and run AI agents within
          defined limits. People remain accountable for what we release.
        </p>
        <a className={styles.textLink} href="#article-source" onClick={(event) => {
          event.preventDefault();
          sourceHeading.current?.scrollIntoView({ block: "start" });
          sourceHeading.current?.focus();
        }}>Trace an article to its source ↓</a>
      </section>

      <section className={styles.splitSection} id="knowledge" aria-labelledby="knowledge-title">
        <div>
          <div className={styles.eyebrow}>Inspiral</div>
          <h2 id="knowledge-title">When does a source apply?</h2>
          <p>
            OpenAI models help identify what a passage means and when it applies. Inspiral
            keeps that meaning connected to its source, relationships and conditions.
          </p>
        </div>
        <div>
          <div className={styles.exampleBox}>
            <strong>Illustration · A policy exception</strong>
            <dl>
              <div><dt>Source</dt><dd>An exception requires approval from an authorised reviewer.</dd></div>
              <div><dt>Meaning</dt><dd>Exceptions are permitted with approval.</dd></div>
              <div><dt>Condition</dt><dd>An authorised reviewer must decide.</dd></div>
              <div><dt>Limit</dt><dd>AI cannot assume approval has been granted.</dd></div>
            </dl>
          </div>
          <details className={styles.disclosure}>
            <summary>How ChatGPT connects through MCP</summary>
            <p>
              Our read-only connection uses the Model Context Protocol. In a controlled test,
              a search found related material. The match alone was insufficient to establish
              the relationship.
            </p>
          </details>
        </div>
      </section>

      <section className={styles.splitSection} aria-labelledby="contentstudio-title">
        <div>
          <div className={styles.eyebrow}>Article development</div>
          <h2 id="contentstudio-title">ContentStudio drafts. ShiftBy decides.</h2>
          <p>
            ContentStudio uses agents powered by the OpenAI API to develop proposals, briefs
            and articles. ShiftBy defines the permitted inputs, tasks and checks.
          </p>
        </div>
        <div>
          <div className={styles.exampleBox}>
            <strong>Separate workflow test</strong>
            <h3>A headline assumed too much</h3>
            <div className={styles.beforeAfter}>
              <div><dt>Before</dt><p>The headline assumed important context had been lost during a handover.</p></div>
              <div><dt>After</dt><p>The revised headline asked whether the context had survived.</p></div>
            </div>
          </div>
          <p className={styles.smallCopy}>
            Automated checks flagged the assumption. ContentStudio corrected the draft and
            repeated the checks. Passing made the draft eligible for human approval. ShiftBy
            decides whether to publish.
          </p>
          <details className={styles.disclosure}>
            <summary>What the checks cover</summary>
            <p>Software rules check required format. OpenAI models help assess whether the source supports the draft&apos;s claims. Checks using the same provider can miss the same mistake.</p>
          </details>
        </div>
      </section>

      <section className={styles.articleSection} id="article-source" aria-labelledby="article-source-title">
        <div className={styles.eyebrow}>Published example</div>
        <h2 id="article-source-title" ref={sourceHeading} tabIndex={-1}>Can you trace this article to its source?</h2>
        <div className={styles.compare}>
          <div className={styles.quoteBox}><strong>The source asks</strong><blockquote>“Who is responsible for the AI-enabled activity, decision, outcome, and remedy?”</blockquote><small>Human–AI Accountability</small></div>
          <div><strong className={styles.violetText}>What the article adds</strong><p>An investigator may lack permission to stop a system. Even someone with that authority needs a practical way to intervene.</p></div>
        </div>
        <div className={styles.articleMeta}>
          <h3>When AI-enabled work goes wrong: Who can act, and on what evidence?</h3>
          <small>Ananda Krishna Marri · Article version 1</small>
          <p className={styles.smallCopy}>The record shows which passage informed this version. You can judge how far the author&apos;s interpretation follows from it.</p>
          <div className={styles.actions}>
            <button ref={sourceTrigger} className={styles.textLinkButton} onClick={openSources} type="button">View source references →</button>
            <Link className={styles.textLink} href="/resources">Open Resources library →</Link>
            <a className={styles.textLink} href="#knowledge">How we develop articles ↑</a>
          </div>
        </div>
      </section>

      <section className={styles.splitSection} aria-labelledby="codex-title">
        <div><div className={styles.eyebrow}>Engineering</div><h2 id="codex-title">We build and test software with Codex</h2><p>Codex helps us write, review and test software. People decide which changes to release.</p></div>
        <div><h3>A keyboard navigation fix</h3><dl className={styles.factList}><div><dt>Finding</dt><dd>Keyboard focus could stay on the wrong heading after returning to a missing Doctrine section.</dd></div><div><dt>Correction</dt><dd>The page now moves focus to the main heading when it cannot find the section.</dd></div><div><dt>Retest</dt><dd>Back returned focus to the page title. Forward returned it to the selected section heading.</dd></div></dl><details className={styles.disclosure}><summary>Where else we use Codex</summary><p>Inspiral, ContentStudio, AI agents, MCP connections and both ShiftBy websites.</p></details></div>
      </section>

      <section className={styles.splitSection} aria-labelledby="design-title">
        <div><div className={styles.eyebrow}>Governance and design</div><h2 id="design-title">We develop policies and designs with ChatGPT</h2></div>
        <div><p>We use ChatGPT Spaces to develop governance documents, policies and website storyboards.</p><p>ChatGPT helped prepare an Inspiral product-video script and illustrations. We produce finished videos separately.</p></div>
      </section>

      <section className={styles.splitSection} aria-labelledby="client-title">
        <div><div className={styles.eyebrow}>Client information</div><h2 id="client-title">Client information stays in Microsoft 365</h2></div>
        <div><p>The OpenAI workflows shown here use ShiftBy&apos;s own material. We keep client information out of Inspiral, ContentStudio, ChatGPT, Codex and direct OpenAI integrations.</p><p>Before work begins, we agree how client information may be used and whether Microsoft 365 Copilot may assist.</p><Link className={styles.textLink} href="/ai-policy">Read our AI Policy →</Link></div>
      </section>

      <section className={styles.splitSection} aria-labelledby="decision-title">
        <div><div className={styles.eyebrow}>Your workflow</div><h2 id="decision-title">Which decision does your team face?</h2></div>
        <div className={styles.endLinks}><Link href="/services#enterprise-knowledge-context-architecture">Which sources can we rely on? →</Link><Link href="/services#ai-agentic-solution-architecture">When should an AI agent pause? →</Link><Link href="/services#ai-governance-quality-architecture">Who can approve an exception? →</Link><Link className={styles.primaryLink} href="/contact">Discuss your workflow →</Link></div>
      </section>

      <dialog ref={sourceDialog} className={styles.sourceDialog} aria-labelledby="source-dialog-title" onCancel={onDialogCancel}>
        <div className={styles.dialogInner}>
          <button className={styles.closeButton} onClick={closeSources} type="button">Close</button>
          <h2 id="source-dialog-title">Source references</h2>
          <p>Reference record for this article version.</p>
          <hr />
          <h3>Original source · ShiftBy</h3>
          <p>Human–AI Accountability</p>
          <h3>Selected excerpt</h3>
          <blockquote>“Who is responsible for the AI-enabled activity, decision, outcome, and remedy?”</blockquote>
          <h3>Recorded relationship</h3>
          <p>Enterprise Capability → addresses → Problem</p>
          <p className={styles.smallCopy}>These references show what informed this article version. They do not independently verify each claim.</p>
          <div className={styles.dialogActions}><button className={styles.textLinkButton} onClick={() => navigator.clipboard?.writeText(`${window.location.origin}/ai-in-practice#sources`)} type="button">Copy source link</button><Link className={styles.textLink} href="/resources" onClick={() => setSourceOpen(false)}>Open Resources library →</Link></div>
          {directEntry ? <p className={styles.directNotice}>You opened this source reference directly. Close returns to this page title.</p> : null}
        </div>
      </dialog>
    </div>
  );
}
