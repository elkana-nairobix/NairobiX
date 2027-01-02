import Image from "next/image";
import { useRef, useState } from "react";
import s from "./demo.module.css";

const projects = [
  { title:"The Courtyard House", kind:"Residential architecture.", photo:"aziz-kouri-CzWpHIxs91s-unsplash.jpg",
    copy:"A family home organized around a garden. Shaded terraces connect the living spaces to the courtyard." },
  { title:"The Workhouse", kind:"Commercial architecture.", photo:"nastuh-abootalebi-eHD8Y1Znfpk-unsplash.jpg",
    copy:"A flexible workspace with daylight along its edges, shared tables and quieter places for focused work." },
];

export function Terra() {
  const [view, select] = useState("Architecture");
  const heading = useRef<HTMLHeadingElement>(null);
  function explore(name: string) {
    select(name);
    requestAnimationFrame(() => {
      heading.current?.focus({preventScroll:true});
      heading.current?.scrollIntoView({block:"nearest", behavior:"instant"});
    });
  }
  const project = projects.find(item => item.title === view);
  const home = view === "Architecture";
  return <div className={s.terra}>
    <div className={s.bar}>
      <b className={s.logo}>terra.</b>
      <div>{["Architecture","Projects","Studio"].map(name => (
        <button key={name} aria-pressed={view === name || (name === "Projects" && !!project)}
          onClick={() => select(name)}>{name}</button>
      ))}</div>
    </div>
    <div className={s.arch}>
      <div>
        <h4 ref={heading} tabIndex={-1}>{project?.title ?? (home ? "Spaces with meaning." : view === "Studio" ? "Our studio." : "Selected projects.")}</h4>
        <p>{project?.copy ?? (home ? "Thoughtful architecture for everyday life." : view === "Studio"
          ? "We design homes and workplaces around light, materials and the rhythms of daily life."
          : "Explore a home and a workplace shaped by their surroundings.")}</p>
        <button onClick={() => explore(home ? "Projects" : "Architecture")}>{home ? "Explore our work ↗" : "← Back to preview"}</button>
      </div>
      <div><Image fill sizes="(max-width:650px) 100vw, 480px"
        src={`/images/photography/${(project ?? projects[1]).photo}`} alt={project === projects[0] ? "Garden beside a shaded house" : "Daylit meeting space with glass walls"}/></div>
    </div>
    <div className={s.projectList}>
      {projects.map(item => <button key={item.title} aria-pressed={view === item.title} onClick={() => explore(item.title)}>
        <Image width={76} height={66} alt="" src={`/images/photography/${item.photo}`}/>
        <span>{item.title}<small>{item.kind}</small></span>↗
      </button>)}
    </div>
    <small>Fictional studio and projects. Photographs illustrate the architectural styles.</small>
  </div>;
}
