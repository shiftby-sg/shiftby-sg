"use client";

import { useEffect } from "react";

function hasBeacon() {
  return document.querySelector('script[data-cf-beacon], script[src^="https://static.cloudflareinsights.com/beacon.min.js"]');
}

export function WebAnalytics() {
  useEffect(() => {
    if (location.hostname !== "www.shiftby.sg") return;
    const controller = new AbortController();
    async function start() {
      // Automatic injection can still be present during rollout or rollback.
      if (hasBeacon()) return;
      try {
        const response = await fetch("/api/web-analytics", {
          signal: controller.signal, credentials: "omit", cache: "no-store"
        });
        if (response.status !== 200) return;
        const config = await response.json();
        if (controller.signal.aborted || hasBeacon() || !config.token) return;
        const script = document.createElement("script");
        script.type = "module";
        script.src = "https://static.cloudflareinsights.com/beacon.min.js";
        script.crossOrigin = "anonymous";
        script.dataset.cfBeacon = JSON.stringify(config);
        document.head.appendChild(script);
      } catch {
        // A blocked or unavailable analytics service must not affect navigation.
      }
    }
    // Wait until the document is parsed and the browser has had a paint opportunity.
    let frame = 0;
    const schedule = () => {
      frame = requestAnimationFrame(() => { frame = requestAnimationFrame(start); });
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", schedule, { once: true, signal: controller.signal });
    } else {
      schedule();
    }
    return () => {
      cancelAnimationFrame(frame);
      controller.abort();
    };
  }, []);
  return null;
}
