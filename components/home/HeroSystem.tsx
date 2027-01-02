"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { useAutoAdvance } from "@/lib/useAutoAdvance";

const TECHNOLOGY = "/images/technology";
const ICONS = `${TECHNOLOGY}/hero/icons`;

type Technology = { name: string; src: string; width: number; height: number };
type Stage = { label: string; longLabels?: boolean; heading?: string; detail: string; technologies: Technology[] };

// Examples of relevant platforms, not prerequisites or partner endorsements.
const STAGES: Stage[] = [
  {
    label: "Marketing",
    detail: "Reach the right audience.",
    technologies: [
      { name: "Google Ads", src: `${ICONS}/google-ads.svg`, width: 30, height: 30 },
      { name: "Meta Ads", src: `${TECHNOLOGY}/meta.svg`, width: 35, height: 24 },
      { name: "LinkedIn Ads", src: `${ICONS}/linkedin.png`, width: 30, height: 26 },
      { name: "X Ads", src: `${ICONS}/x.png`, width: 36, height: 36 },
    ],
  },
  {
    label: "Digital Experience",
    detail: "Build better digital experiences.",
    technologies: [
      { name: "Next.js", src: `${ICONS}/nextjs.svg`, width: 26, height: 26 },
      { name: "WordPress", src: `${ICONS}/wordpress.png`, width: 40, height: 40 },
      { name: "Shopify", src: `${TECHNOLOGY}/shopify.svg`, width: 24, height: 28 },
    ],
  },
  {
    label: "CRM",
    detail: "Connect customer relationships.",
    technologies: [
      { name: "Zoho CRM", src: `${ICONS}/zoho-crm.png`, width: 33, height: 33 },
      { name: "HubSpot", src: `${TECHNOLOGY}/hubspot.svg`, width: 27, height: 27 },
      { name: "Salesforce", src: `${ICONS}/salesforce.png`, width: 44, height: 31 },
    ],
  },
  {
    label: "Automation",
    detail: "Make everyday work flow.",
    technologies: [
      { name: "n8n", src: `${ICONS}/n8n.svg`, width: 42, height: 17 },
      { name: "Make", src: `${ICONS}/make.svg`, width: 46, height: 46 },
      { name: "Zapier", src: `${ICONS}/zapier.svg`, width: 29, height: 29 },
    ],
  },
  {
    label: "AI",
    heading: "Artificial Intelligence",
    detail: "Put intelligence to work.",
    technologies: [
      { name: "OpenAI", src: `${TECHNOLOGY}/openai.svg`, width: 42, height: 42 },
      { name: "Claude", src: `${ICONS}/claude.png`, width: 29, height: 29 },
      { name: "Gemini", src: `${ICONS}/gemini.png`, width: 31, height: 31 },
    ],
  },
  {
    label: "Operations",
    heading: "Business Operations",
    detail: "Connect your business processes.",
    technologies: [
      { name: "Zoho One", src: `${ICONS}/zoho-one.png`, width: 30, height: 30 },
      { name: "Microsoft 365", src: `${ICONS}/microsoft-365.svg`, width: 26, height: 29 },
      { name: "Google Workspace", src: `${TECHNOLOGY}/google.svg`, width: 25, height: 26 },
    ],
  },
  {
    label: "Analytics",
    detail: "Understand what drives results.",
    technologies: [
      { name: "Google Analytics", src: `${ICONS}/analytics.svg`, width: 28, height: 30 },
      { name: "Data Studio", src: `${ICONS}/data-studio.svg`, width: 30, height: 30 },
      { name: "Microsoft Power BI", src: `${ICONS}/power-bi.svg`, width: 21, height: 28 },
    ],
  },
  {
    label: "Optimization",
    longLabels: true,
    detail: "Keep improving what works.",
    technologies: [
      { name: "Google Search Console", src: `${ICONS}/search-console.svg`, width: 32, height: 32 },
      { name: "Microsoft Clarity", src: `${ICONS}/clarity.png`, width: 28, height: 28 },
      { name: "PageSpeed Insights", src: `${ICONS}/pagespeed.png`, width: 24, height: 24 },
    ],
  },
];

// Every rail position below is derived from this, so the signal segment and
// the feedback loop line up with the nodes without measuring the DOM.
const ROW = 44;
const NODE_X = 26;
const RAIL_HEIGHT = ROW * STAGES.length;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Keep the shared timer and pointer behaviour. Keyboard focus latches
 * the pause until the visitor explicitly restarts the rotation.
 */
export function HeroSystem() {
  const [paused, setPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  // The first active state is revealed by the CSS entrance; once the
  // sequence has moved on, newly-active nodes should switch on with the
  // short signal delay rather than replay that ~1000ms intro.
  const [hasAdvanced, setHasAdvanced] = useState(false);

  const select = (index: number) => {
    setHasAdvanced(true);
    setActiveIndex(index);
  };

  const { containerRef, containerHandlers } = useAutoAdvance({
    enabled: !paused,
    itemCount: STAGES.length,
    activeIndex,
    onAdvance: select,
  });

  const loopActive = hasAdvanced && activeIndex === 0;

  return (
    <div
      ref={containerRef}
      onPointerEnter={containerHandlers.onPointerEnter}
      onPointerLeave={containerHandlers.onPointerLeave}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) setPaused(true);
      }}
      role="group"
      aria-label="Connected business system"
      className={`relative rounded-lg border border-white/10 bg-[#0a0a0c]/80 backdrop-blur-sm ${
        hasAdvanced ? "" : "hero-system-intro"
      }`}
    >
      {/* Registration marks — drawing-board corners. */}
      <span aria-hidden="true" className="absolute -left-2 -top-2 h-3 w-3 border-l border-t border-white/25" />
      <span aria-hidden="true" className="absolute -right-2 -top-2 h-3 w-3 border-r border-t border-white/25" />
      <span aria-hidden="true" className="absolute -bottom-2 -left-2 h-3 w-3 border-b border-l border-white/25" />
      <span aria-hidden="true" className="absolute -bottom-2 -right-2 h-3 w-3 border-b border-r border-white/25" />

      <div className="flex min-h-11 items-center justify-between gap-2 border-b border-white/10 px-3 py-1.5 sm:px-5">
        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/75 sm:tracking-[0.22em]">
          <span aria-hidden="true" className="h-px w-3 bg-[var(--color-primary)]" />
          Connected Business System
        </p>
        <p aria-hidden="true" className="ml-auto whitespace-nowrap font-mono text-[10px] tabular-nums tracking-[0.2em] text-slate-400">
          <span className="text-white/80">{pad(activeIndex + 1)}</span> / {pad(STAGES.length)}
        </p>
        <button
          type="button"
          aria-label={paused ? "Resume automatic rotation" : "Pause automatic rotation"}
          title={paused ? "Resume automatic rotation" : "Pause automatic rotation"}
          onClick={() => setPaused(!paused)}
          className="grid size-8 shrink-0 place-items-center rounded text-white/75 hover:text-white motion-reduce:hidden [&>svg]:pointer-events-none"
        >
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        </button>
      </div>

      <div className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="relative px-2 py-4 sm:px-3">
          <div className="relative" style={{ height: RAIL_HEIGHT }}>
            {/* Base rail */}
            <span
              aria-hidden="true"
              className="hero-draw-y absolute w-px bg-white/12"
              style={{ left: NODE_X, top: ROW / 2, height: RAIL_HEIGHT - ROW, animationDelay: "850ms" }}
            />
            {/* Feedback loop: Optimization back into Marketing */}
            <svg
              aria-hidden="true"
              className="absolute left-0 top-0 overflow-visible"
              width={NODE_X}
              height={RAIL_HEIGHT}
              fill="none"
            >
              <path
                d={`M ${NODE_X - 6} ${RAIL_HEIGHT - ROW / 2} H 8 V ${ROW / 2} H ${NODE_X - 6}`}
                className="stroke-white/15"
                strokeWidth="1"
                strokeDasharray="2 4"
              />
              <path
                d={`M ${NODE_X - 6} ${RAIL_HEIGHT - ROW / 2} H 8 V ${ROW / 2} H ${NODE_X - 6}`}
                className="stroke-[var(--color-primary)] transition-opacity duration-500 ease-out"
                strokeWidth="1"
                style={{ opacity: loopActive ? 0.9 : 0 }}
              />
            </svg>
            {/* Signal: the one segment leading into the active node, redrawn
                (via key) on every change so it reads as travelling into the
                new state. At the wrap the loop above carries it instead. */}
            {activeIndex > 0 ? (
              <span
                key={activeIndex}
                aria-hidden="true"
                className="hero-signal-draw absolute w-[2px] bg-[var(--color-primary)]"
                style={{ left: NODE_X - 0.5, top: ROW / 2 + (activeIndex - 1) * ROW, height: ROW }}
              />
            ) : null}

            <ol aria-label="Business capabilities" className="relative">
              {STAGES.map((stage, index) => {
                const isActive = index === activeIndex;
                return (
                  <li key={stage.label}>
                    <button
                      type="button"
                      onClick={() => {
                        setPaused(true);
                        select(index);
                      }}
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse") select(index);
                      }}
                      onFocus={() => select(index)}
                      aria-pressed={isActive}
                      className={`group relative flex w-full items-center gap-3 rounded-md pr-3 text-left transition-colors duration-300 focus-visible:outline-offset-[-2px] ${
                        isActive ? "bg-white/[0.035]" : "hover:bg-white/[0.02]"
                      }`}
                      style={{ height: ROW, paddingLeft: NODE_X - 6 }}
                    >
                      <span className="relative flex h-3 w-3 flex-none items-center justify-center">
                        <span
                          className={`h-[9px] w-[9px] rounded-full border bg-[#0a0a0c] transition-colors duration-300 ${
                            isActive ? "border-[var(--color-primary)]" : "border-white/25 group-hover:border-white/50"
                          }`}
                        />
                        {isActive ? (
                          <span className="hero-node-on absolute h-[9px] w-[9px] rounded-full bg-[var(--color-primary)] shadow-[0_0_0_4px_rgba(249,115,22,0.14)]" />
                        ) : null}
                      </span>
                      <span className="w-5 flex-none font-mono text-[10px] text-slate-400 lg:hidden xl:inline">
                        {pad(index + 1)}
                      </span>
                      <span
                        className={`text-[11px] font-medium leading-tight uppercase tracking-[0.18em] transition-colors duration-300 lg:tracking-[0.12em] ${
                          isActive ? "text-white" : "text-white/70 group-hover:text-white/80"
                        }`}
                      >
                        {stage.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Every stage's detail is stacked in one grid cell so the pane is
            always as tall as its longest entry — autoplay never shifts the
            layout around it. Not a live region: announcing every 3.5s
            autoplay step would talk over the rest of the page. */}
        <div className="grid border-t border-white/10 sm:border-l sm:border-t-0">
          {STAGES.map((stage, index) => {
            const isActive = index === activeIndex;
            const following = STAGES[(index + 1) % STAGES.length];
            return (
              <div
                key={stage.label}
                aria-hidden={!isActive}
                className={`col-start-1 row-start-1 flex flex-col p-5 transition-[opacity,visibility,transform] ease-out motion-reduce:transition-none sm:p-6 lg:p-4 xl:p-6 ${
                  isActive
                    ? "visible translate-y-0 opacity-100 delay-150 duration-300"
                    : "invisible translate-y-1 opacity-0 duration-200"
                }`}
              >
                <h2 className="font-display text-2xl font-medium tracking-tight text-white">{stage.heading ?? stage.label}</h2>
                <p className="mt-3 text-[15px] leading-6 text-[var(--text-secondary)]">{stage.detail}</p>
                <ul
                  aria-label="Platform examples"
                  className={`mt-6 grid gap-y-4 text-center text-xs font-medium leading-4 text-white/90 ${
                    stage.technologies.length === 4
                      ? "grid-cols-2 min-[370px]:max-sm:[&>li]:flex-row min-[370px]:max-sm:[&>li]:text-left"
                      : stage.longLabels
                        ? "grid-cols-3 lg:grid-cols-1 lg:gap-y-3 lg:text-left lg:text-[13px] lg:[&>li]:flex-row"
                        : "grid-cols-3 lg:-mx-3"
                  }`}
                >
                  {stage.technologies.map((tech) => (
                    <li key={tech.name} className="flex flex-col items-center gap-2 text-balance">
                      <span className="flex h-8 w-11 shrink-0 items-center justify-center">
                        <Image
                          src={tech.src}
                          alt=""
                          width={tech.width}
                          height={tech.height}
                          loading="eager"
                          fetchPriority="low"
                          className="max-w-none object-contain"
                        />
                      </span>
                      {tech.name}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto flex items-center gap-2 pt-12 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400 sm:pt-14">
                  Next
                  <span aria-hidden="true">→</span>
                  <span className="text-white/80">{following.label}</span>
                </p>
              </div>
            );
          })}
          <a
            href="/images/technology/hero/credits.txt"
            className="relative col-start-1 row-start-1 mx-5 mb-11 self-end justify-self-start text-xs leading-6 text-slate-400 underline decoration-white/25 underline-offset-4 hover:text-white sm:mx-6 sm:mb-14 lg:mx-4 xl:mx-6"
          >
            Technology credits
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="flex items-center gap-5 border-t border-white/10 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 sm:px-5"
      >
        <span className="flex items-center gap-2 whitespace-nowrap">
          <span className="h-[2px] w-4 bg-[var(--color-primary)]" />
          Signal
        </span>
        <span className="flex items-center gap-2 whitespace-nowrap">
          <span className="w-4 border-t border-dashed border-white/30" />
          Feedback loop
        </span>
      </div>
    </div>
  );
}
