"use client";

import { useEffect, useRef, useState } from "react";

import { insightHref } from "@/lib/insight-slugs";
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

function locationSafePath(slug: string) { return insightHref(slug); }

export default function ArticleLineageView({ lineage, semanticPath }: {
  lineage: PublicArticleLineage;
  semanticPath: ResourceArticle["semanticPath"];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (location.hash === "#sources") dialog.current?.showModal();
    const onPop = () => { if (location.hash === "#sources") dialog.current?.showModal(); else dialog.current?.close(); };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  function close() { dialog.current?.close(); if (location.hash === "#sources") history.replaceState(null, "", location.pathname + location.search); }
  async function copy() { await navigator.clipboard.writeText(location.origin + location.pathname + "#sources"); setCopied(true); }


  return (
    <section className={styles.contextGroup}>
      <h3 className={styles.contextLabel}>Article sources</h3>
      <p className={styles.lineageIntro}>Source and reference details</p>
      <button className={styles.lineageTrigger} onClick={() => { history.pushState(null, "", "#sources"); dialog.current?.showModal(); }} ref={trigger} type="button">
        View source references →
      </button>

      <dialog
        aria-labelledby="article-lineage-title"
        className={styles.lineageDialog}
        onClick={(event) => { if (event.target === dialog.current) close(); }}
        onCancel={(event) => { event.preventDefault(); close(); }}
        onClose={() => { if (location.hash === "#sources") history.replaceState(null, "", location.pathname + location.search); trigger.current?.focus(); }}
        ref={dialog}
      >
        <div className={styles.lineageDialogInner}>
          <header className={styles.lineageHeader}>
            <div>
              <h2 id="article-lineage-title">Source references</h2>
              <p>Article {lineage.article.version} · {lineage.article.title}</p>
            </div>
            <button aria-label="Close lineage references" className={styles.lineageClose} onClick={close} type="button">Close</button>
          </header>

          <div className={styles.lineageList}>
            <div className={styles.lineageRow}><h3>Original source · ShiftBy</h3><a className={styles.sourceLink} href={lineage.source.webURL} target="_blank" rel="noopener noreferrer">{lineage.source.name} ↗</a></div>
            <div className={styles.lineageRow}><h3>{lineage.passages.length === 1 && lineage.passages[0].excerpt ? "Selected excerpt" : `${lineage.passages.length} passage ${lineage.passages.length === 1 ? "reference" : "references"}`}</h3>
              {lineage.passages[0].excerpt ? <blockquote className={styles.passageExcerpt}>“{lineage.passages[0].excerpt}”</blockquote> : <p>The public record includes passage IDs. Passage text is unavailable here.</p>}
            </div>
            <div className={styles.lineageRow}><h3>What this means</h3><p>{lineage.passages[0].excerpt ? "The excerpt identifies the problem this article explores." : "The record connects a capability with a knowledge object. The passage text remains outside this public record."}</p><h3>Recorded relationship</h3><p>{semanticPath.length > 1 ? formatTypePath(semanticPath) : lineage.relationships[0].predicate.replaceAll("_", " ")}</p></div>
            <p>These references show what informed this article version. They do not independently verify each claim.</p>
            <div className={styles.lineageActions}><button type="button" onClick={copy}>{copied ? "Copied" : "Copy reference link"}</button><a href={locationSafePath(lineage.article.slug)}>Read article →</a></div>
            <details className={styles.passageDetails}><summary>Technical references</summary>
              {[["Article",lineage.article.id],["System",lineage.system.id],["Source",lineage.source.id],["Cluster",lineage.cluster.id],...lineage.capabilityIDs.map((id):[string,string]=>["Capability",id]),...lineage.relationships.flatMap((r):[string,string][]=>[["Relationship",r.id],["From",r.fromObjectID],["To",r.toObjectID]]),...lineage.passages.map((p):[string,string]=>["Passage",p.id])].map(([label,id],index)=><div className={styles.referenceItem} key={`${label}-${index}`}><strong>{label}</strong><code>{id}</code><button type="button" onClick={() => navigator.clipboard.writeText(id)}>Copy</button></div>)}
            </details>
            <details className={styles.passageDetails}><summary>How this article was developed</summary><p>Inspiral connects source passages with knowledge and relationships. ContentStudio records the references selected for an article version. ShiftBy publishes the article and its public references.</p></details>
          </div>
        </div>
      </dialog>
    </section>
  );
}
