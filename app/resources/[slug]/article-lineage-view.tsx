"use client";

import { useRef } from "react";

import type { PublicArticleLineage } from "@/lib/public-article-lineage";

import styles from "./article.module.css";

export default function ArticleLineageView({ lineage }: { lineage: PublicArticleLineage }) {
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
            <div className={styles.lineageRow}>
              <dt>Article ID and version</dt>
              <dd><span className={styles.referenceID}>{lineage.article.id}</span> · {lineage.article.version}</dd>
            </div>
            <div className={styles.lineageRow}>
              <dt>Selected capability</dt>
              <dd>{lineage.capabilityIDs.map((id) => <span className={styles.referenceLine} key={id}>{id}</span>)}</dd>
            </div>
            <div className={styles.lineageRow}>
              <dt>Selected cluster</dt>
              <dd><span className={styles.referenceID}>{lineage.cluster.id}</span></dd>
            </div>
            {lineage.relationships.length > 0 ? (
              <div className={styles.lineageRow}>
                <dt>Relationship references</dt>
                <dd>{lineage.relationships.map((relationship) => (
                  <span className={styles.referenceLine} key={relationship.id}>
                    <span className={styles.referenceID}>{relationship.id}</span>
                    <span className={styles.relationshipDetail}>{relationship.fromObjectID} → {relationship.predicate} → {relationship.toObjectID}</span>
                  </span>
                ))}</dd>
              </div>
            ) : null}
            <div className={styles.lineageRow}>
              <dt>Passage references</dt>
              <dd>
                {lineage.passages.length} selected {lineage.passages.length === 1 ? "passage" : "passages"}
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
              <dd>{lineage.system.name}<span className={styles.referenceMeta}>{lineage.system.id}</span></dd>
            </div>
            <div className={styles.lineageRow}>
              <dt>Source record</dt>
              <dd>{lineage.source.name}<span className={styles.referenceMeta}>{lineage.source.id}</span></dd>
            </div>
            <div className={styles.lineageRow}>
              <dt>Original source URL</dt>
              <dd><a className={styles.sourceLink} href={lineage.source.webURL} rel="noopener noreferrer" target="_blank">{lineage.source.webURL} ↗</a></dd>
            </div>
          </dl>
          <p className={styles.lineageNote}>These are Article-level source references. A passage does not necessarily define a meaning object or support every claim.</p>
        </div>
      </dialog>
    </section>
  );
}
