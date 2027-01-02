"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import s from "./page.module.css";

const disciplines = [
  ["Marketing", "Creating opportunities.", "Helping businesses connect with the right people, build relationships and create meaningful demand."],
  ["Together", "Better together.", "Marketing creates opportunities. Technology expands what's possible. Together, they can help businesses achieve more."],
  ["Technology", "Building possibilities.", "Creating better digital experiences, smarter processes and capabilities that support business ambitions."],
];

const principles = [
  ["Business before technology.", "We begin with what a business needs to achieve. The solution follows the requirement."],
  ["Quality in every detail.", "From the way something looks to the way it works, every detail should serve a purpose."],
  ["Clarity through simplicity.", "We believe effective solutions should make business easier, not unnecessarily complicated."],
  ["Progress beyond delivery.", "We design with the next step in mind, so businesses can continue to learn, adapt and improve."],
];

const steps = Array.from({ length: 17 }, (_, i) => i);
const orange = "var(--color-primary)";

function Beam({ active, reverse }: { active: boolean; reverse: boolean }) {
  return (
    <g transform={reverse ? "translate(640 0) scale(-1 1)" : undefined}
      stroke={active ? orange : "#ced3d5"} opacity={active ? 1 : .64}>
      <path d="M48 240 464 32 592 96 176 304Z" fill={active ? orange : "#b8c1cb"} fillOpacity=".11"/>
      <path d="M48 240v88l128 64 416-208V96M176 304v88"/>
      {steps.map(i => (
        <path key={i} transform={`translate(${26*i} ${-13*i})`} d="M48 328v-88l128 64v88L48 328" opacity=".48"/>
      ))}
      {[1,2,3].map(i => <path key={i} d="M48 240l128 64L592 96" transform={`translate(0 ${22*i})`} opacity=".5"/>)}
    </g>
  );
}

export function Intersection() {
  const [selected, select] = useState(1);
  return (
    <div className={s.study}>
      <Reveal>
        <svg viewBox="0 0 640 474" fill="none" role="img" aria-label="Marketing and technology intersect to create business progress." className={s.drawing}>
          <path stroke="#ffffff42" strokeDasharray="4 5" d="M0 0 640 320M0 320 640 0M0 128 640 448M0 448 640 128M320 0V462M48 130V404M592 130V404"/>
          <Beam active={selected === 0} reverse={false}/>
          <Beam active={selected === 2} reverse/>
          <g stroke={orange} opacity={selected === 1 ? 1 : .48}>
            <path d="M192 160 320 96 448 160V248L320 312 192 248Z" fill="#251811" fillOpacity=".85"/>
            {steps.map(i => <path key={i} d="M192 160 320 224 448 160 320 96Z" transform={`translate(0 ${5.5*i})`} opacity=".67"/>)}
            <path d="M192 160 320 96 448 160 320 224Z" fill={orange} fillOpacity=".38"/>
            <path d="M320 224V409" />
            <path pathLength="1" className={s.trace} d="M320 160 592 24M522 24H592V94" strokeWidth="3"/>
            <circle cx="320" cy="160" r="5" fill={orange}/>
          </g>
          <g textAnchor="middle" fill="white" fontSize="22">
            <text x="124" y="432">Marketing</text>
            <text x="516" y="432">Technology</text>
            <text x="320" y="461" fill="#ff9347" letterSpacing="2" fontSize="19">BUSINESS PROGRESS</text>
          </g>
        </svg>
      </Reveal>
      <div role="group" aria-label="Highlight a discipline or their intersection">
        {disciplines.map(([name, title, detail], i) => (
          <div className={s.row} key={name}>
            <h3><button aria-pressed={selected === i} onClick={() => select(i)}>
              <small>{name}</small>{title}
            </button></h3>
            <p>{detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Plate({ index }: { index: number }) {
  return (
    <svg className={s.plate} viewBox="0 0 400 360" aria-hidden fill="none" stroke="currentColor" strokeWidth=".85">
      <path opacity=".35" strokeDasharray="3 5" d="M0 180H400M200 0V360M20 0 380 360M20 360 380 0"/>
      <g key={index} className={s.ink}>
        {index === 0 && <>
          {steps.map(i => <circle key={i} cx="200" cy="180" r={18+i*8} opacity={1-i*.04}/>)}
          <path stroke={orange} strokeWidth="2" d="M200 80V280M100 180H300"/>
          <circle cx="200" cy="180" r="10" fill={orange} stroke="none"/>
        </>}
        {index === 1 && <>
          {steps.map(i => <path key={i} opacity={i%4 ? .24 : .85} d={`M${56+i*18} 12V348 M32 ${36+i*18}H368`}/>)}
          <circle cx="200" cy="180" r="144"/>
          <path d="M56 180 200 36 344 180 200 324Z M56 36 344 324M56 324 344 36"/>
          <g stroke={orange} strokeWidth="2">
            <path d="M200 108h72v72h-72z" fill={orange} fillOpacity=".12"/>
            <circle cx="236" cy="144" r="36"/>
            <path d="M200 180 272 108"/>
          </g>
        </>}
        {index === 2 && <>
          {steps.map(i => <path key={i} opacity=".54" d={`M36 ${30+i*18} 200 180 360 60 M${40+i*12} 320 200 180`}/>)}
          <path stroke={orange} strokeWidth="3" d="M40 300 360 60H260M360 60V160"/>
        </>}
        {index === 3 && <>
          {steps.slice(0,6).map(i => (
            <g transform={`translate(${34+48*i} ${274-34*i})`} key={i}>
              <path d={`M0 0 42 21 84 0 42-21Z M0 0v${34*i+24}l42 21V21M42 ${34*i+45}l42-21V0`} fill="#f3f0ea"/>
            </g>
          ))}
          <path d="M40 220 326 18H238M326 18V106" stroke={orange} strokeWidth="3"/>
        </>}
      </g>
    </svg>
  );
}

export function Standards() {
  const [selected, select] = useState(1);
  return (
    <div className={s.standard}>
      <ol>
        {principles.map(([title, detail], i) => (
          <li className={s.row} key={title}>
            <h3><button aria-pressed={selected === i} onClick={() => select(i)}>
              <small>0{i+1}</small>{title}
            </button></h3>
            <p>{detail}</p>
            {selected === i && <div className={s.inline}><Plate index={i}/></div>}
          </li>
        ))}
      </ol>
      <Plate index={selected}/>
    </div>
  );
}
