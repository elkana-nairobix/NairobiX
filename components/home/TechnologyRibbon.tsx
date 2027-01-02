"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import styles from "./TechnologyShowcase.module.css";

const SPEED = 36; // CSS pixels per second

function scrollLogos(event: KeyboardEvent<HTMLDivElement>) {
  const viewport = event.currentTarget;
  switch (event.key) {
    case "Home":
      viewport.scrollLeft = 0;
      break;
    case "End":
      viewport.scrollLeft = viewport.scrollWidth;
      break;
    case "ArrowLeft":
    case "ArrowRight":
      viewport.scrollLeft += (event.key === "ArrowLeft" ? -1 : 1) * viewport.clientWidth / 2;
      break;
    default:
      return;
  }
  event.preventDefault();
}

export function TechnologyRibbon({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [moving, setMoving] = useState(false);
  const [visible, setVisible] = useState(false);
  const animation = useRef<Animation | null>(null);

  useEffect(() => {
    const row = track.current!;
    if (!row.animate || !window.ResizeObserver || !window.IntersectionObserver) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setMoving(!preference.matches);
    syncMotion();
    preference.addEventListener("change", syncMotion);

    let intersecting = false;
    const syncVisibility = () => setVisible(intersecting && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting;
      syncVisibility();
    });
    observer.observe(row.parentElement!);

    // Warm the full sequence near the section, including logos far off to the right.
    const warm = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      row.querySelectorAll("img").forEach((image) => { image.loading = "eager"; });
      warm.disconnect();
    }, { rootMargin: "600px 0px" });
    warm.observe(row.parentElement!);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      warm.disconnect();
      preference.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!moving) return;
    const row = track.current!;
    row.parentElement!.scrollLeft = 0;
    // Each list owns half a gap at both ends. The two lists are identical
    // including padding, so one cycle is exactly half the track.
    const duration = () => row.getBoundingClientRect().width * 500 / SPEED;
    const loop = row.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }],
      { duration: duration(), iterations: Infinity, easing: "linear" }
    );
    loop.pause();
    animation.current = loop;
    const observer = new ResizeObserver(() => {
      const effect = loop.effect!;
      const progress = effect.getComputedTiming().progress ?? 0;
      const ms = duration();
      effect.updateTiming({ duration: ms });
      loop.currentTime = progress * ms;
    });
    observer.observe(row);
    return () => {
      observer.disconnect();
      loop.cancel();
      animation.current = null;
    };
  }, [moving]);

  useEffect(() => {
    if (visible && moving && !paused) animation.current?.play();
    else animation.current?.pause();
  }, [visible, moving, paused]);

  return (
    <div className={styles.ribbon} data-motion={moving}>
      <div
        className={styles.viewport}
        role="group"
        aria-label="Technology logos"
        tabIndex={moving ? undefined : 0}
        onKeyDown={moving ? undefined : scrollLogos}
      >
        <div className={styles.track} ref={track}>
          <ul aria-label="Selected technologies">{children}</ul>
          {moving && <ul aria-hidden="true">{children}</ul>}
        </div>
      </div>
      <Container>
        <div className={styles.controls}>
          {moving && (
            <button
              type="button"
              aria-label={paused ? "Resume animation" : "Pause animation"}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? <Play aria-hidden="true" size={18} /> : <Pause aria-hidden="true" size={18} />}
            </button>
          )}
        </div>
      </Container>
    </div>
  );
}
