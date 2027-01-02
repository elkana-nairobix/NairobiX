"use client";

import { useEffect } from "react";
import { captureAttribution, captureTouch } from "@/lib/attribution";
import { measureAction, publicPage } from "@/lib/measurement";
import { hasMarketingConsent } from "@/lib/cookie-consent";

export function AttributionTracker() {
  useEffect(() => {
    const capture = () => {
      if (!publicPage() || !hasMarketingConsent()) return;
      captureAttribution();
      captureTouch();
    };
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const demo = event.target.closest<HTMLElement>("[data-demo-action]");
      if (demo) measureAction("demo_engagement", { demo_type: demo.dataset.demoAction });
      const link = event.target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.origin !== location.origin ||
        link.pathname !== "/get-started" || location.pathname === link.pathname) return;
      measureAction("get_started_click", {
        cta_location: link.closest("header") ? "header" : link.closest("footer") ? "footer" : "page",
      });
    };
    window.addEventListener("nairobix:marketing-page", capture);
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("nairobix:marketing-page", capture);
    };
  }, []);
  return null;
}
