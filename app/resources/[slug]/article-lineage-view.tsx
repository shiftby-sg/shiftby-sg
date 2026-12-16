"use client";

import { useRef } from "react";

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

  return (
    <section className={styles.contextGroup}>
      <h3 className={styles.contextLabel}>Article sources</h3>
      <p className={styles.lineageIntro}>Source and reference details</p>
      <button className={styles.lineageTrigger} onClick={() => dialog.current?.showModal()} ref={trigger} type="button">
        View source references →
      </button>

      <dialog
        aria-labelledby="article-lineage-title"
        className={styles.lineageDialog}
        onClick={(event) => { if (event.target === dialog.current) dialog.current?.close(); }}
        onClose={() => trigger.current?.focus()}
        ref={dialog}
      >
        <div className={styles.lineageDialogInner}>
          <header className={styles.lineageHeader}>
            <div>
              <h2 id="article-lineage-title">Source references</h2>
              <p>Reference record for this Article version.</p>
            </div>
            <button aria-label="Close lineage references" className={styles.lineageClose} onClick={() => dialog.current?.close()} type="button">Close</button>
          </header>

          <dl className={styles.lineageList}>
            {semanticPath.length > 1 ? (
              <div className={styles.lineageRow}>
                <dt>Selected knowledge path</dt>
                <dd>{formatTypePath(semanticPath)}</dd>
              </div>
            ) : null}
            <div className={styles.lineageRow}>
              <dt>Selected capability</dt>
              <dd>{lineage.capabilityIDs.map((id) => <span className={styles.referenceLine} key={id}>
                {lineage.capabilityNames?.find((item) => item.id === id)?.name ?? id}
                {lineage.capabilityNames?.some((item) => item.id === id) ? <span className={styles.referenceMeta}>{id}</span> : null}
              </span>)}</dd>
            </div>
            <div className={styles.lineageRow}>
              <dt>{lineage.passages.length === 1 && lineage.passages[0].objectID ? "Primary Problem passage" : "Passage references"}</dt>
              <dd>
                {lineage.passages.length === 1 && lineage.passages[0].excerpt ? (
                  <p className={styles.passageExcerpt}>“{lineage.passages[0].excerpt}”</p>
                ) : lineage.passages.length === 1 && lineage.passages[0].objectID
                  ? "One passage linked to the selected Problem"
                  : `${lineage.passages.length} selected ${lineage.passages.length === 1 ? "passage" : "passages"}`}
                <details className={styles.passageDetails}>
                  <summary>Show passage IDs</summary>
                  <ol className={styles.passageIds}>
                    {lineage.passages.map((passage) => <li key={passage.id}><code>{passage.id}</code></li>)}
                  </ol>
                </details>
              </dd>
            </div>
            <div className={styles.lineageRow}>
              <dt>Source system</dt>
              <dd>{lineage.system.name}</dd>
            </div>
            <div className={styles.lineageRow}>
              <dt>Source record</dt>
              <dd>{lineage.source.name}</dd>
            </div>
            <div className={styles.lineageRow}>
              <dt>Original source URL</dt>
              <dd><a className={styles.sourceLink} href={lineage.source.webURL} rel="noopener noreferrer" target="_blank">{lineage.source.webURL} ↗</a></dd>
            </div>
            <div className={styles.lineageRow}>
              <dt>Technical references</dt>
              <dd><details className={styles.passageDetails}>
                <summary>Show Article, cluster, and relationship IDs</summary>
                <div className={styles.technicalReferences}>
                  <p>Article: <code>{lineage.article.id}</code> · {lineage.article.version}</p>
                  <p>Cluster: <code>{lineage.cluster.id}</code></p>
                  <p>System: <code>{lineage.system.id}</code></p>
                  <p>Source: <code>{lineage.source.id}</code></p>
                  {lineage.relationships.map((relationship) => <p key={relationship.id}>
                    Relationship: <code>{relationship.id}</code><br />
                    <code>{relationship.fromObjectID}</code> → {relationship.predicate.toLowerCase().replaceAll("_", " ")} → <code>{relationship.toObjectID}</code>
                  </p>)}
                </div>
              </details></dd>
            </div>
          </dl>
          <p className={styles.lineageNote}><strong>About this Article’s lineage.</strong> These references identify the source, selected capability, relationship, and Problem passage used in its development. They provide traceability, not independent verification of every claim.</p>
        </div>
      </dialog>
    </section>
  );
}
