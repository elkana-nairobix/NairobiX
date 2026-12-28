"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Minus } from "lucide-react";
import { usePresentation } from "./usePresentation";
import styles from "./ScenarioShowcase.module.css";

const chapters = [
  {
    name: "Marketing",
    headline: "Reach the right people.",
    situation: "A business wants to increase its visibility, attract customers and make its marketing more effective.",
    application: "A coordinated approach to strategy, content, campaigns and performance measurement, designed around the business's audience and objectives.",
    image: "product-filming.webp",
    alt: "A creator presenting a product to a smartphone camera.",
    position: "30% 22%",
    id: "campaign",
  },
  {
    name: "Technology",
    headline: "Build a smarter business.",
    situation: "A business wants better digital experiences, less manual work and systems that support its everyday operations.",
    application: "Digital platforms, AI-powered workflows and connected business systems, selected around the way the business operates.",
    image: "pexels-spoton-pos-2160258094-37594420.jpg",
    alt: "A restaurant operator entering an order on a touchscreen.",
    position: "58% 50%",
    id: "operations",
  },
  {
    name: "Marketing + Technology",
    headline: "Connect the whole picture.",
    situation: "A business wants its marketing, customer experiences and operations to work together as one connected business.",
    application: "Marketing, digital experiences, customer relationships and business operations working together around shared objectives.",
    image: "pexels-mikhail-nilov-9301316.jpg",
    alt: "Colleagues reviewing plans together around a laptop.",
    position: "55% 16%",
    id: "connected",
  },
] as const;

export function ScenarioShowcase() {
  const { step, interaction } = usePresentation(chapters.length, "gallery");
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <>
      <div {...interaction} className={styles.gallery} role="group" aria-label="In practice">
        {chapters.map(({ name, id, headline, situation, application, image, alt, position }, index) => {
          const open = expanded === id;
          return (
            <article key={id} className={styles.feature} data-open={open} data-preview={step === index}>
              <Image
                fill
                sizes="(min-width: 1280px) 480px, (min-width: 960px) 38vw, (min-width: 530px) 460px, 90vw"
                src={`/images/photography/${image}`}
                alt={alt}
                style={{ objectFit: "cover", objectPosition: position }}
              />
              <div className={styles.copy}>
                <p className={styles.label}><span className="font-mono">0{index + 1} /</span> {name}</p>
                <h3 className="font-display">{headline}</h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`practice-${id}`}
                  onFocus={(event) => {
                    const feature = event.currentTarget.closest("article");
                    const gallery = feature?.parentElement;
                    if (feature && gallery && gallery.scrollWidth > gallery.clientWidth) {
                      gallery.scrollLeft = feature.offsetLeft;
                    }
                  }}
                  onClick={() => setExpanded(open ? null : id)}
                >
                  Learn more<span className="sr-only"> about {name}</span>
                  {open ? <Minus aria-hidden size={17} /> : <ArrowUpRight aria-hidden size={17} />}
                </button>
                <div id={`practice-${id}`} className={styles.detail} inert={!open}>
                  <div>
                    <p>{situation}</p>
                    <p>{application}</p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-[var(--text-secondary)]">Illustrative scenarios. Not client results.</p>
    </>
  );
}
