"use client";

import { DeferredImage } from "@/components/deferred-image";
import { lazy, Suspense, useState } from "react";
import s from "./conversation.module.css";
import { views } from "./conversation-views";

const ConversationDialog = lazy(() => import("./conversation-dialog"));

export default function KnowledgeConversation() {
  const [open, setOpen] = useState(false);

  return (
    <figure className={s.figure}>
      <button className={s.preview} type="button" aria-haspopup="dialog"
        aria-describedby="bounded-ai-summary"
        onClick={() => setOpen(true)}>
        <span className={s.question}>
          <strong>Ask in ChatGPT</strong>
          <span className={s.prompt}>
            <DeferredImage src={views[0].image} alt="Inspiral Knowledge — what is bounded AI?" sizes="(max-width: 720px) 92vw, 42vw" />
          </span>
        </span>
        <span className={s.card}>
          <strong>Find relevant knowledge</strong>
          <span className={s.path}>
            <DeferredImage src={views[0].image} alt={views[0].alt} sizes="(max-width: 720px) 92vw, 42vw" />
          </span>
          <span className={s.evidence}>
            <strong>Check the sources</strong>
            <span>7 linked passages</span>
          </span>
        </span>
        <span className={s.response}>
          <strong>ChatGPT explains the limits on AI</strong>
          <span className={s.table}>
            <DeferredImage src={views[1].image} alt={views[1].alt} sizes="(max-width: 720px) 92vw, 42vw" />
          </span>
          <span id="bounded-ai-summary" className={s.summary}>Agents can choose actions within limits.</span>
        </span>
        <span className={s.enlarge}>Enlarge conversation <span aria-hidden="true">⤢</span></span>
      </button>
      {open && (
        <Suspense fallback={<span role="status" style={{ position: "absolute" }}>Loading…</span>}>
          <ConversationDialog onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </figure>
  );
}
