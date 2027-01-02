"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Reach, Presence, Repetition, Fragments } from "./ChallengeArt";
import { usePresentation } from "./usePresentation";
import styles from "./GrowthBreakdown.module.css";

// Editorial choices only. These are independent of assessment stages and CRM values.
const challenges = [
  {
    label: "YOU WANT TO",
    headline: "Reach more customers.",
    description: "Your business has something valuable to offer, but reaching the right people consistently is a challenge.",
    Art: Reach,
  },
  {
    label: "YOUR BUSINESS HAS",
    headline: "Outgrown its digital presence.",
    description: "Your website or digital platforms no longer reflect the quality, ambitions or needs of your business.",
    Art: Presence,
  },
  {
    label: "TOO MUCH WORK IS",
    headline: "Still done manually.",
    description: "Repetitive tasks and disconnected tools take time away from more important work.",
    Art: Repetition,
  },
  {
    label: "YOU NEED",
    headline: "More clarity and control.",
    description: "Information is scattered, making it difficult to manage operations and make confident decisions.",
    Art: Fragments,
  },
];

const pad = (value: number) => String(value).padStart(2, "0");

export function GrowthBreakdown() {
  const { step, interaction } = usePresentation(challenges.length, "challenges");
  const [manual, setManual] = useState<number | null>(null);
  const selected = manual ?? step;
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = challenges.length;
    let next;
    switch (event.key) {
      case "ArrowDown": next = (index + 1) % count; break;
      case "ArrowUp": next = (index + count - 1) % count; break;
      case "Home": next = 0; break;
      case "End": next = count - 1; break;
      default: return;
    }
    event.preventDefault();
    tabs.current[next]?.focus();
  }

  return (
    <div {...interaction} className={styles.feature}>
      <Reveal className={styles.selector}>
        <div role="tablist" aria-label="Business challenges" aria-orientation="vertical" className={styles.list}>
          <span aria-hidden="true" className={styles.marker} style={{ transform: `translateY(${selected * 100}%)` }} />
          {challenges.map(({ label, headline }, index) => (
            <button
              type="button"
              role="tab"
              key={headline}
              ref={(node) => { tabs.current[index] = node; }}
              id={`${id}-tab-${index}`}
              aria-controls={`${id}-panel-${index}`}
              aria-selected={index === selected}
              tabIndex={index === selected ? 0 : -1}
              onClick={() => setManual(index)}
              onFocus={() => setManual(index)}
              onKeyDown={(event) => navigate(event, index)}
              className={styles.tab}
            >
              <span aria-hidden="true" className={styles.number}>{pad(index + 1)}</span>
              <span>
                <span className={styles.label}>{label}</span>
                <span className={styles.headline}>{headline}</span>
              </span>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M2 9h13m-5-5 5 5-5 5" />
              </svg>
            </button>
          ))}
        </div>
      </Reveal>
      <div className={styles.panels}>
        {challenges.map(({ headline, description, Art }, index) => (
          <div
            key={headline}
            role="tabpanel"
            id={`${id}-panel-${index}`}
            aria-labelledby={`${id}-tab-${index}`}
            aria-hidden={selected !== index}
            inert={selected !== index}
            tabIndex={selected === index ? 0 : -1}
            className={styles.panel}
          >
            <div className={styles.detail}>
              <div className={styles.legend}>
                THE CHALLENGE
                <span aria-hidden="true">{pad(index + 1)} / {pad(challenges.length)}</span>
              </div>
              <p>{description}</p>
            </div>
            <div className={styles.figure}>
              {selected === index && <Art />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
