"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { returnKey } from "../source-entry-link";

import type { PublicArticleLineage } from "@/lib/public-article-lineage";
import type { ResourceArticle } from "@/lib/resources";

import styles from "./article.module.css";

function formatTypePath(nodes: ResourceArticle["semanticPath"]): string {
  const parts = [nodes[0].type];
  for (let index = 1; index < nodes.length; index++) {
    const previous = nodes[index - 1];
    const arrow = previous.directionToNext === "incoming" ? "←" : "→";
    parts.push(arrow, previous.relationshipToNext!.replaceAll("_", " ").toLowerCase(), arrow, nodes[index].type);
  }
  return parts.join(" ");
}

export default function ArticleLineageView({ lineage, semanticPath }: {
  lineage: PublicArticleLineage;
  semanticPath: ResourceArticle["semanticPath"];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const inlineOpen = useRef(false);
  const [copied, setCopied] = useState(false);
  const [copiedId, setCopiedId] = useState("");
  const router = useRouter();
  useEffect(() => {
    const saved = sessionStorage.getItem(returnKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as { url?: string; articlePath?: string };
        if (parsed.articlePath === location.pathname && location.hash === "#sources") {
          history.replaceState({ ...history.state, insightSourceReturn: saved }, "", location.href);
        } else if (parsed.articlePath !== location.pathname) {
          sessionStorage.removeItem(returnKey);
        }
      } catch {
        sessionStorage.removeItem(returnKey);
      }
    }
    if (location.hash === "#sources") dialog.current?.showModal();
    const onPop = () => {
      if (location.hash === "#sources") {
        if (!dialog.current?.open) dialog.current?.showModal();
      } else {
        dialog.current?.close();
        if (inlineOpen.current) opener.current?.focus();
        inlineOpen.current = false;
        opener.current = null;
      }
    };
    const onOpen = (event: Event) => {
      opener.current = (event as CustomEvent<HTMLButtonElement>).detail;
      inlineOpen.current = true;
      history.pushState({ ...history.state, insightSourceInline: true }, "", "#sources");
      dialog.current?.showModal();
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("open-article-sources", onOpen);
    return () => { window.removeEventListener("popstate", onPop); window.removeEventListener("open-article-sources", onOpen); };
  }, []);
  function close() {
    dialog.current?.close();
    if (inlineOpen.current) { history.back(); opener.current?.focus(); return; }
    const saved = history.state?.insightSourceReturn;
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as { url?: string; articlePath?: string };
        if (parsed.articlePath === location.pathname && parsed.url) {
          sessionStorage.setItem(returnKey, saved);
          router.back();
          return;
        }
      } catch {
        // Discard malformed navigation state.
      }
      sessionStorage.removeItem(returnKey);
    }
    if (location.hash === "#sources") history.replaceState(history.state, "", location.pathname + location.search);
    document.querySelector<HTMLElement>("h1")?.focus();
  }
  async function copy() { await navigator.clipboard.writeText(location.origin + location.pathname + "#sources"); setCopied(true); }
  function readArticle() {
    dialog.current?.close();
    sessionStorage.removeItem(returnKey);
    if (history.state?.insightSourceReturn) {
      const nextState = { ...history.state };
      delete nextState.insightSourceReturn;
      history.replaceState(nextState, "", location.href);
    }
    if (inlineOpen.current) { inlineOpen.current = false; history.back(); }
    else history.replaceState(history.state, "", location.pathname + location.search);
    requestAnimationFrame(() => document.querySelector<HTMLElement>("h1")?.focus());
  }


  return (
    <section className={styles.contextGroup}>
      <h3 className={styles.contextLabel}>Article sources</h3>
      <p className={styles.lineageIntro}>ShiftBy · {lineage.source.name}</p>
      <button className={styles.lineageTrigger} onClick={() => { opener.current = trigger.current; inlineOpen.current = true; history.pushState({ ...history.state, insightSourceInline: true }, "", "#sources"); dialog.current?.showModal(); }} ref={trigger} type="button">
        View source references →
      </button>

      <dialog
        aria-labelledby="article-lineage-title"
        className={styles.lineageDialog}
        onClick={(event) => { if (event.target === dialog.current) close(); }}
        onCancel={(event) => { event.preventDefault(); close(); }}
        onClose={() => { if (location.hash === "#sources" && !inlineOpen.current && !history.state?.insightSourceReturn) history.replaceState(history.state, "", location.pathname + location.search); }}
        ref={dialog}
      >
        <div className={styles.lineageDialogInner}>
          <button aria-label="Close lineage references" className={styles.lineageClose} onClick={close} type="button">Close</button>
          <header className={styles.lineageHeader}>
            <div>
              <h2 id="article-lineage-title">Source references</h2>
              <p>Article {lineage.article.version} · {lineage.article.title}</p>
            </div>
          </header>

          <div className={styles.lineageList}>
            <div className={styles.lineageRow}><h3>Original source · ShiftBy</h3><a className={styles.sourceLink} href={lineage.source.webURL} target="_blank" rel="noopener noreferrer">{lineage.source.name} ↗</a></div>
            <div className={styles.lineageRow}><h3>{lineage.passages.length === 1 && lineage.passages[0].excerpt ? "Selected excerpt" : `${lineage.passages.length} passage ${lineage.passages.length === 1 ? "reference" : "references"}`}</h3>
              {lineage.passages[0].excerpt ? <blockquote className={styles.passageExcerpt}>“{lineage.passages[0].excerpt}”</blockquote> : <p>The public record includes passage IDs. Passage text is unavailable here.</p>}
            </div>
            <div className={styles.lineageRow}><h3>What this means</h3><p>{lineage.passages[0].excerpt ? "The excerpt identifies the problem this article explores." : "The record connects a capability with a knowledge object. The passage text remains outside this public record."}</p><h3>Recorded relationship</h3><p>{semanticPath.length > 1 ? formatTypePath(semanticPath) : lineage.relationships[0].predicate.replaceAll("_", " ")}</p></div>
            <p>These references show what informed this article version. They do not independently verify each claim.</p>
            <div className={styles.lineageActions}><button type="button" onClick={copy}>{copied ? "Copied" : "Copy source link"}</button><button className={styles.readArticle} type="button" onClick={readArticle}>Read article →</button></div>
            <details className={styles.passageDetails}><summary>Technical references</summary>
              {[["Article and source",[["Article",lineage.article.id],["System",lineage.system.id],["Source",lineage.source.id]]],["Knowledge path",[["Cluster",lineage.cluster.id],...lineage.capabilityIDs.map((id):[string,string]=>["Capability",id]),...lineage.relationships.flatMap((r):[string,string][]=>[["Relationship · "+r.predicate,r.id],["From",r.fromObjectID],["To",r.toObjectID]])]],["Passages",lineage.passages.map((p):[string,string]=>["Passage",p.id])]].map(([group,items])=><section key={group as string}><h3>{group as string}</h3>{(items as [string,string][]).map(([label,id],index)=><div className={styles.referenceItem} key={`${label}-${index}`}><strong>{label}</strong><code>{id}</code><button type="button" onClick={async () => { await navigator.clipboard.writeText(id); setCopiedId(id); }} aria-label={`Copy ${label} identifier`}>{copiedId === id ? "Copied" : "Copy"}</button></div>)}</section>)}
              <span aria-live="polite" className={styles.visuallyHidden}>{copiedId ? "Identifier copied" : ""}</span>
            </details>
            <details className={styles.passageDetails}><summary>How this article was developed</summary><p>Inspiral connects source passages with knowledge and relationships. ContentStudio records the references selected for an article version. ShiftBy publishes the article and its public references.</p></details>
          </div>
        </div>
      </dialog>
    </section>
  );
}
