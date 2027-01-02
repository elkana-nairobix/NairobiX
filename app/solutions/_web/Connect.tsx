import { useState } from "react";
import s from "./demo.module.css";

const stages = [["Discovery & planning","Complete"],["Design","Complete"],["Development","In progress"],["Testing & launch","Upcoming"]];
const documents = [
  ["Project scope.pdf","The redesign covers the homepage, service pages and contact journey."],
  ["Design direction.pdf","Homepage review · Check the headline, featured work and enquiry link before the next design review."],
  ["Content requirements.pdf","Prepare service descriptions, contact details and approved photography."],
];

export function Connect() {
  const [area, select] = useState("Overview");
  const [preview, open] = useState(-1);
  function navigate(name: string, index = -1) {
    select(name);
    open(index);
  }
  return <div className={s.connect}>
    <div className={s.bar}><b className={s.logo}>connect.</b><span>Alex · Client</span></div>
    <div className={s.workspace}>
      <div>{["Overview","Projects","Documents","Support"].map(name => (
        <button key={name} aria-pressed={area === name} onClick={() => navigate(name)}>{name}</button>
      ))}</div>
      <div>
        <h4 aria-live="polite">{area === "Overview" ? "Welcome back, Alex." : area}</h4>
        {area === "Overview" && <>
          <p>Here&apos;s what&apos;s happening with your project.</p>
          <div className={s.project}><strong>Website redesign</strong><p>Development · In progress</p>
            <button onClick={() => navigate("Projects")}>Explore project →</button>
          </div>
          <small>Design approval</small>
          <button onClick={() => navigate("Documents",1)}>Review homepage design ↗</button>
        </>}
        {area === "Projects" && <>
          <strong>Website redesign</strong>
          <ol>{stages.map(([stage,status]) => <li key={stage}>{stage}<span>{status}</span></li>)}</ol>
        </>}
        {area === "Documents" && documents.map(([name,body],i) => (
          <div key={name} className={s.doc}>
            <button aria-expanded={preview===i} onClick={() => open(preview===i ? -1 : i)}>{name} {preview===i ? "−" : "+"}</button>
            {preview===i && <p>{body}</p>}
          </div>
        ))}
        {area === "Support" && <>
          <p>Keep project questions and replies together in a shared conversation.</p>
          <div className={s.project}><strong>Homepage review · Answered</strong>
            <p>Alex — Where can I find the review notes?</p><p>Project team — Open Design direction in Documents for the homepage checklist.</p>
            <button onClick={() => navigate("Documents",1)}>View notes →</button>
          </div>
        </>}
      </div>
    </div>
    <small>Sample workspace · Fictional project information.</small>
  </div>;
}
