"use client";

import { DeferredImage } from "@/components/deferred-image";
import { useRef, useState } from "react";
import overviewPoster from "./screens/inspiral-overview.webp";
import styles from "./ai-in-practice.module.css";

export default function OverviewPlayer() {
  const player = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  function playOverview() {
    const video = player.current;
    if (!video) return;
    setFailed(false);
    setStarted(true);
    video.hidden = false;
    video.focus({ preventScroll: true });
    video.play().catch(() => {
      setStarted(false);
      setFailed(true);
    });
  }

  return (
    <>
      <div className={styles.poster}>
        <video
          ref={player}
          hidden={!started}
          controls
          playsInline
          preload="none"
          aria-label="Inspiral product overview"
          src="https://inspiral.dev/videos/inspiral-overview-full-story.mp4?v=9"
        />
        {!started && (
          <button type="button" aria-label="Play Inspiral product overview" onClick={playOverview}>
            <DeferredImage src={overviewPoster} alt="" sizes="(max-width: 799px) 92vw, 540px" />
            <svg aria-hidden="true" viewBox="0 0 48 48"><path fill="white" d="M18 13 35 24 18 35Z" /></svg>
          </button>
        )}
      </div>
      {failed && <div role="status">Playback failed. Try again or use the overview link below.</div>}
    </>
  );
}
