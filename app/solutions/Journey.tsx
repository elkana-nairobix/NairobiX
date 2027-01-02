"use client";

import { solutionPath } from "@/lib/solution-path";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { OpenChatButton } from "@/components/open-chat-button";
import s from "./solutions.module.css";

export function SolutionLink({ slug, title }: { slug: string; title: string }) {
  return (
    <Link href={solutionPath(slug)} className={s.action}>
      Explore {title} <ArrowUpRight size={19} aria-hidden/>
    </Link>
  );
}

export function AskNia() {
  return (
    <span>
      <OpenChatButton className={s.action} aria-haspopup="dialog">
        Ask Nia <ArrowUpRight aria-hidden size={18}/>
      </OpenChatButton>
    </span>
  );
}

const stages = [
  ["Attract", "Digital Marketing", "Create the opportunity.", "A potential customer discovers your business through a relevant marketing campaign or search result."],
  ["Engage", "Web & Digital Solutions", "Make the experience count.", "They visit your website, explore your offering and submit an enquiry through a well-designed digital experience."],
  ["Connect", "CRM & Business Systems", "Keep the relationship moving.", "The enquiry becomes an organized customer record, with clear ownership and visibility of the next step."],
  ["Optimize", "AI & Automation", "Make the process smarter.", "Suitable automation routes information, creates follow-up tasks and reduces repetitive administrative work."],
];

const stations = [
  { x: 106, y: 233, label: "Search", symbol: <>
    <circle cx="-9" cy="-47" r="24"/><circle cx="-9" cy="-47" r="18" strokeWidth="1"/>
    <path d="M8-30 31-7" strokeWidth="6"/>
  </> },
  { x: 274, y: 317, label: "Enquiry", symbol: <>
    <path d="M-39-60H39V-8H-39Z M-39-60 0-29 39-60M-39-8-9-36M39-8 9-36"/>
  </> },
  { x: 442, y: 233, label: "Record", symbol: <>
    <path d="M-40-61H40V-7H-40ZM-34-68H34M-28-75H28M5-45H29M5-34H24M5-23H18"/>
    <circle cx="-18" cy="-42" r="7"/><path d="M-31-21a13 11 0 0 1 26 0"/>
  </> },
  { x: 610, y: 149, label: "Follow-up", symbol: <>
    <path d="M-31-50V-70H-11V-50ZM-21-50V-18H8M-21-60H8M16-60l7 7 13-15M16-18l7 7 13-15"/>
  </> },
];

function RouteDrawing({ current }: { current: number }) {
  return (
    <svg viewBox="0 0 720 440" aria-hidden fill="none" className={s.route}>
      <g stroke="#ada99f" strokeDasharray="3 5">
        <path d="M0 180 500 430M0 264 334 431M34 113 610 401M68 420 720 94M10 365 720 10M274 401 720 178"/>
        {stations.map(({x,y}) => <path key={x} d={`M${x} ${y-138}v220`}/>)}
      </g>
      <path d="M22 191 274 317 697 105.5M659 105.5H697V143" stroke="#aa4a08" strokeWidth="2.5"/>
      {stations.map(({x,y,label,symbol}, i) => (
        <g key={label} transform={`translate(${x} ${y})`} className={s.station} data-active={i === current}>
          <g stroke="currentColor" strokeWidth="1.4" fill="#f3f0ea">
            {[18,12,6,0].map(offset => <path key={offset} transform={`translate(0 ${offset})`} d="M-74 0 0-37 74 0 0 37Z"/>)}
          </g>
          <g className={s.symbol}>
            <path d="M-74 0 0-37 74 0 0 37Z" fill="currentColor" stroke="currentColor"/>
            <path d="M-74 0V18L0 55 74 18V0M0 37V55" stroke="currentColor"/>
            <g transform="matrix(1 .32 0 1 0 -6)" stroke="#272520" strokeWidth="3" fill="#f3f0ea" strokeLinejoin="round">
              {symbol}
            </g>
          </g>
          <text y="84" fill="#24221e" fontSize="21" textAnchor="middle">0{i+1} / {label}</text>
        </g>
      ))}
    </svg>
  );
}

export function Journey() {
  const [current, setCurrent] = useState(0);
  return (
    <div className={s.journey}>
      <div className={s.steps} role="group" aria-label="Business journey stages">
        {stages.map(([name], i) => (
          <button key={name} type="button" aria-pressed={i === current} aria-controls="stage-story"
            onClick={() => {
              if (current === i) return;
              setCurrent(i);
            }}>
            <span>0{i+1}</span>{name}
          </button>
        ))}
      </div>
      <div className={s.story} aria-live="polite" aria-atomic="true" id="stage-story">
        {stages.map(([name, solution, heading, detail], i) => (
          <div key={name} aria-hidden={current !== i}>
            <p className={s.label}>{solution}</p>
            <h3>{heading}</h3>
            <p>{detail}</p>
          </div>
        ))}
      </div>
      <figure>
        <RouteDrawing current={current}/>
        <figcaption>Illustrative business journey.</figcaption>
      </figure>
    </div>
  );
}
