"use client";

import Image from "next/image";
import { useState } from "react";
import s from "./network.module.css";

const examples = [
  {
    role: "Marketing agency", model: "Client partnership", image: "solutions/web-design-workspace",
    title: "A campaign needs a better website.",
    story: "An agency is planning a product launch. Its client needs a store that can handle orders when the campaign goes live.",
    delivery: "The agency leads the campaign and client relationship. NairobiX could build the store and connect checkout to fulfilment.",
  },
  {
    role: "Technology company", model: "Client partnership", image: "solutions/content-studio",
    title: "A new platform needs an audience.",
    story: "A software company has built a booking platform for a client. The client wants help reaching potential customers.",
    delivery: "The software company supports the platform. NairobiX could plan the launch, produce content and run targeted campaigns.",
  },
  {
    role: "Business consultant", model: "Referral partnership", image: "solutions/dispatch-tablet",
    title: "A distributor is losing track of enquiries.",
    story: "A consultant notices that the sales team is following up from separate spreadsheets. The owner wants a shared view of every lead.",
    delivery: "With the owner’s permission, the consultant introduces NairobiX. We could assess the sales process and propose a CRM directly to the business.",
  },
];

export function Examples() {
  const [index, setIndex] = useState(0);
  const example = examples[index];
  return (
    <div className={s.examples}>
      <div className={s.selector} role="group" aria-label="Choose an illustrative scenario">
        {examples.map(({ role }, i) => (
          <button key={role} type="button" aria-pressed={i === index} aria-controls="example" onClick={() => setIndex(i)}>
            {role}
          </button>
        ))}
      </div>
      <div id="example" className={s.scene} aria-live="polite" aria-atomic="true">
        <div className={s.photo}>
          <Image key={example.image} src={`/images/${example.image}.webp`} fill sizes="(max-width: 760px) 96vw, (max-width: 1280px) 46vw, 560px" alt="" />
        </div>
        <div key={example.role} className={s.copy}>
          <span>{example.model}</span>
          <h3>{example.title}</h3>
          <p>{example.story}</p>
          <p>{example.delivery}</p>
        </div>
      </div>
    </div>
  );
}
