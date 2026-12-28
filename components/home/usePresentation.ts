"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

// One pass per mount. Unlike the looping hero, user interaction ends the pass.
export function usePresentation(count: number, mode: "challenges" | "gallery") {
  const gallery = mode === "gallery";
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(gallery ? -1 : 0);
  const [stopped, setStopped] = useState(false);
  const reduced = usePrefersReducedMotion();
  const done = stopped || step >= (gallery ? count : count - 1);

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced || done || !window.IntersectionObserver) return;

    const desktop = window.matchMedia("(min-width: 960px)");
    let visible = false;
    let timer: number | undefined;

    function schedule() {
      window.clearTimeout(timer);
      if (!visible || document.hidden || (gallery && !desktop.matches)) return;
      // Let the gallery entrance finish before widening the first photograph.
      timer = window.setTimeout(() => {
        if (!document.hidden) setStep(step + 1);
      }, step < 0 ? 700 : 6000);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.55;
      schedule();
    }, { threshold: 0.55 });
    observer.observe(node);
    document.addEventListener("visibilitychange", schedule);
    if (gallery) desktop.addEventListener("change", schedule);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      if (gallery) desktop.removeEventListener("change", schedule);
    };
  }, [done, gallery, reduced, step]);

  const stop = () => setStopped(true);
  return {
    step: gallery && (done || reduced) ? -1 : step,
    interaction: {
      ref,
      onFocusCapture: stop,
      onPointerDownCapture: stop,
      onMouseEnter: stop,
      onClickCapture: stop,
    },
  };
}
