"use client";

import Image from "next/image";
import { useRef } from "react";
import styles from "./ai-in-practice.module.css";
import { articleChecks as checks } from "@/content/article-checks";

const runs = [
  ["b3acd.webp", "Publication on hold", "Six of seven stages completed. A source check flagged the draft for review."],
  ["eec1f.webp", "Awaiting human approval", "All seven stages completed. A person still decides whether to publish."]
];

export default function WorkflowEvidence() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className={styles.action} type="button" aria-haspopup="dialog" onClick={() => {
        dialog.current?.showModal();
        dialog.current?.scrollTo(0, 0);
      }}>See the review steps</button>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="evidence-title">
        <form method="dialog">
          <h3 id="evidence-title">Article review process</h3>
          <button type="submit">Close</button>
        </form>
        <div className={styles.runs}>
          {runs.map(([file, title, description]) => (
            <figure key={file}>
              <figcaption><strong>{title}</strong>{description}</figcaption>
              <a href={"/governance/" + file} target="_blank" rel="noopener noreferrer">
                <span className={styles.grounding}>
                  <Image unoptimized src={"/governance/" + file} width={3440} height={1180} alt="" />
                </span>
                Open full screenshot · {title} ↗
              </a>
            </figure>
          ))}
        </div>
        <figure>
          <figcaption><strong>Six checks passed</strong></figcaption>
          <ul>
            {checks.map(([name, question]) => (
              <li key={name}><strong>{name}</strong>{question}</li>
            ))}
          </ul>
          <p>Human approval is pending. The editor has yet to confirm source disclosure.</p>
          <a href="/governance/article-quality-and-approval.webp" target="_blank" rel="noopener noreferrer">
            <Image unoptimized src="/governance/publish-approval.webp" width={1070} height={220} alt="Source disclosure is unchecked and Approve and publish is disabled." />
            Open full article and approval screenshot ↗
          </a>
        </figure>
      </dialog>
    </>
  );
}
