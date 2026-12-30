"use client";

import Image from "next/image";
import { DeferredImage } from "./deferred-image";
import { useRef, useState } from "react";
import path from "./screens/qualified-path.webp";
import answer from "./screens/chatgpt-answer.webp";
import s from "./conversation.module.css";

const views = [
  {
    label: "Knowledge",
    image: path,
    alt: "Inspiral Knowledge card in ChatGPT showing a Bounded AI capability linked to a condition.",
    caption: "Our read-only connection uses MCP to retrieve knowledge from Inspiral. This view shows when it applies and links to seven supporting passages.",
  },
  {
    label: "Answer",
    image: answer,
    alt: "ChatGPT’s explanation of Bounded AI with a table of five boundaries.",
    caption: "ChatGPT explains what an AI agent can access, decide, do and produce, and which resources it can use.",
  },
];

export default function KnowledgeConversation() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, select] = useState(0);
  const [zoom, setZoom] = useState(1);
  const view = views[selected];
  const ratio = view.image.width / view.image.height;

  function showView(index: number) {
    select(index);
    setZoom(1);
  }

  return (
    <figure className={s.figure}>
      <button className={s.preview} type="button" aria-haspopup="dialog"
        aria-describedby="bounded-ai-summary"
        onClick={() => {
          showView(0);
          dialog.current?.showModal();
          dialog.current?.scrollTo(0, 0);
        }}>
        <span className={s.question}>
          <strong>Ask in ChatGPT</strong>
          <span className={s.prompt}>
            <DeferredImage src={path} alt="Inspiral Knowledge — what is bounded AI?" sizes="(max-width: 720px) 92vw, 42vw" />
          </span>
        </span>
        <span className={s.card}>
          <strong>Find relevant knowledge</strong>
          <span className={s.path}>
            <DeferredImage src={path} alt={views[0].alt} sizes="(max-width: 720px) 92vw, 42vw" />
          </span>
          <span className={s.evidence}>
            <strong>Check the sources</strong>
            <span>7 linked passages</span>
          </span>
        </span>
        <span className={s.response}>
          <strong>ChatGPT explains the limits on AI</strong>
          <span className={s.table}>
            <DeferredImage src={answer} alt={views[1].alt} sizes="(max-width: 720px) 92vw, 42vw" />
          </span>
          <span id="bounded-ai-summary" className={s.summary}>Agents can choose actions within limits.</span>
        </span>
        <span className={s.enlarge}>Enlarge conversation <span aria-hidden="true">⤢</span></span>
      </button>
      <dialog ref={dialog} className={s.dialog} aria-label="Bounded AI conversation">
        <div className={s.controls}>
          {views.map(({ label }, i) => (
            <button key={label} type="button" aria-pressed={selected === i} onClick={() => showView(i)}>{label}</button>
          ))}
          <button type="button" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <div key={view.label} className={s.scroll} tabIndex={0} role="region"
          style={{ aspectRatio: ratio / zoom }} aria-label={view.label + " at " + zoom * 100 + "%"}
          aria-describedby="conversation-description">
          <Image src={view.image} alt={view.alt} unoptimized
            style={{ width: zoom * 100 + "%", maxWidth: zoom * ratio * 100 + "cqh" }} />
        </div>
        <div className={s.zoom}>
          <button type="button" aria-label="Zoom out" disabled={zoom === 1} onClick={() => setZoom(zoom - .5)}>−</button>
          <button type="button" aria-label="Fit image" onClick={() => setZoom(1)}>Fit</button>
          <button type="button" aria-label="Zoom in" disabled={zoom === 4} onClick={() => setZoom(zoom + .5)}>+</button>
        </div>
        <div id="conversation-description" aria-live="polite">{view.caption}</div>
      </dialog>
    </figure>
  );
}
