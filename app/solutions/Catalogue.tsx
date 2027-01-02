"use client";

import { solutionPath } from "@/lib/solution-path";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SolutionLink } from "./Journey";
import s from "./catalogue.module.css";

const capabilities = [
  {
    title: "Digital Marketing", slug: "digital-marketing",
    photo: "content-studio", position: "54% 60%", alt: "A creator setting up her phone and studio light for a recording.",
    outcome: "Reach the right customers.",
    description: "Build visibility, engage your audience and create meaningful opportunities for your business.",
    services: ["Marketing strategy & planning.", "Social media & content.", "Paid advertising.", "Search optimization & customer engagement."],
  },
  {
    title: "Web & Digital Solutions", slug: "web-digital-solutions",
    photo: "web-design-workspace", position: "34% 48%", alt: "A website design open across a laptop and desktop display.",
    outcome: "Build better digital experiences.",
    description: "Create websites, applications and digital platforms built around your business and its customers.",
    services: ["Website design & development.", "E-commerce.", "Web applications.", "Digital platforms & portals."],
  },
  {
    title: "AI & Automation", slug: "ai-solutions",
    photo: "voice-assistant", position: "44% 24%", alt: "A man speaking into a smartphone outdoors.",
    outcome: "Make everyday work smarter.",
    description: "Introduce practical intelligence into your business and simplify repetitive business processes.",
    services: ["AI assistants & agents.", "Business process automation.", "Intelligent workflows.", "AI integration."],
  },
  {
    title: "CRM & Business Systems", slug: "crm-sales",
    photo: "dispatch-tablet", position: "47% 45%", alt: "A worker checking shipment information on a tablet beside a delivery van.",
    outcome: "Connect your business operations.",
    description: "Bring customer relationships, information and business processes together.",
    services: ["CRM implementation.", "Lead & sales management.", "Business management systems.", "Systems integration."],
  },
];

export function Catalogue() {
  const [selected, select] = useState(0);
  const pending = useRef<number | undefined>(undefined);
  const cancel = () => window.clearTimeout(pending.current);
  useEffect(() => cancel, []);

  return (
    <div className={s.gallery} data-selected={selected} onFocusCapture={cancel}>
      {capabilities.map((item, i) => {
        const active = i === selected;
        const label = `0${i+1} / ${i ? "Technology" : "Marketing"}`;
        return (
          <div key={item.slug} className={s.item} data-active={active}>
            <div className={s.panel}>
              <Image src={`/images/solutions/${item.photo}.webp`} fill alt={item.alt}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
                sizes="(min-width: 1280px) 688px, (min-width: 960px) 55vw, 100vw"
                style={{ objectPosition: item.position }}/>
              <h3>
                <button type="button" aria-expanded={active} aria-controls={item.slug}
                  onPointerEnter={event => {
                    cancel();
                    if (!active && event.pointerType === "mouse" && matchMedia("(min-width: 960px) and (hover: hover)").matches
                      && !event.currentTarget.closest("[data-selected]")?.querySelector(":focus-visible")) {
                      pending.current = window.setTimeout(() => select(i), 300);
                    }
                  }}
                  onPointerLeave={cancel}
                  onPointerDown={cancel}
                  onClick={event => {
                    cancel();
                    select(i);
                    const panel = event.currentTarget;
                    if (!active && matchMedia("(max-width: 959px)").matches) {
                      requestAnimationFrame(() => panel.scrollIntoView({ block: "nearest", behavior: "instant" }));
                    }
                  }}>
                  <span className={s.number}>0{i+1}<span> / {i ? "Technology" : "Marketing"}</span></span>
                  <span className={s.title}>{item.title}</span>
                  <span className={s.outcome}>{item.outcome}</span>
                </button>
              </h3>
              <Link className={s.direct} href={solutionPath(item.slug)} aria-label={`Explore solution: ${item.title}`}>
                <span>Explore solution</span><ArrowUpRight size={23} aria-hidden/>
              </Link>
            </div>
            <div id={item.slug} className={s.details} aria-hidden={!active}>
              <div>
                <p className={s.label}>{label}</p>
                <p className={s.name}>{item.title}</p>
                <p>{item.description}</p>
              </div>
              <ul>{item.services.map(service => <li key={service}>{service}</li>)}</ul>
              <SolutionLink slug={item.slug} title={item.title}/>
            </div>
          </div>
        );
      })}
    </div>
  );
}
