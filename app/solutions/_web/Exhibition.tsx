"use client";

import { useState } from "react";
import { ArrowDownRight } from "lucide-react";
import { Terra } from "./Terra";
import { Store, ProductPhoto } from "./Store";
import { Reserve } from "./Reserve";
import { Connect } from "./Connect";
import { money, products } from "./products";
import s from "./demo.module.css";

const exhibits = [
  { title:"Websites", Demo:Terra, headline:"Make a stronger first impression.",
    copy:"Purposeful websites that communicate your value and make it easy for customers to take the next step.",
    services:["Corporate websites","Landing pages","Content-managed websites","Website redesign and development"] },
  { title:"E-commerce", Demo:Store, headline:"Make shopping feel effortless.",
    copy:"Online stores that help customers discover products, shop confidently and complete purchases.",
    services:["Online stores","Product catalogues","Payment integrations","Order management"] },
  { title:"Web applications", Demo:Reserve, headline:"Make useful things possible.",
    copy:"Custom digital applications that simplify tasks and create new ways to interact with your business.",
    services:["Custom web applications","Booking and scheduling systems","Interactive business tools","Purpose-built digital workflows"] },
  { title:"Digital platforms & portals", Demo:Connect, headline:"Bring people and information together.",
    copy:"Digital environments where customers, teams and partners can access information and services.",
    services:["Client portals","Membership platforms","Self-service experiences","Connected digital platforms"] },
];

export function Exhibition() {
  const [active, select] = useState(0);
  const { Demo } = exhibits[active];
  return <>
    <div className={s.index} role="group" aria-label="Explore digital products">
      {exhibits.map(({title},i) => <button key={title} aria-pressed={active===i} onClick={() => select(i)}>
        <span>0{i+1}</span>{title}<ArrowDownRight aria-hidden size={20}/>
      </button>)}
    </div>
    <p className={s.disclosure}>Interactive illustrative experiences. Not client projects or live commercial services.</p>
    <div className={s.show}>
      <div className={s.canvas}>
        <h3 className="sr-only">{exhibits[active].title} demonstration</h3>
        <Demo/>
      </div>
      <div aria-live="polite">
        {exhibits.map(({title,headline,copy,services},i) => (
          <article key={title} hidden={active!==i}>
            <h3>{headline}</h3><p>{copy}</p>
            <ul>{services.map(service => <li key={service}>{service}</li>)}</ul>
          </article>
        ))}
      </div>
    </div>
  </>;
}

const chair = products[0];

export function Craft() {
  const [mode, setMode] = useState("Desktop");
  const [added, setAdded] = useState(false);
  return <div>
    <div className={s.modes} role="group" aria-label="Product design views">
      {["Desktop","Mobile","Design details"].map(view =>
        <button key={view} aria-pressed={mode === view} onClick={() => setMode(view)}>{view}</button>)}
    </div>
    <div className={s.study}>
      {mode === "Design details" ? <div className={s.spec}>
        <div><small>Typography</small><b className={s.logo}>forma.</b><p>Fraunces for titles<br/>Geist for product information</p></div>
        <div><small>Colour palette</small><div className={s.swatches}><span>Forest</span><span>Cream</span><span>Oak</span></div></div>
        <div><small>Spacing</small>{[8,16,32].map(size => <div className={s.space} key={size}><i style={{width:size}}/>{size} px</div>)}</div>
        <div><small>Button states · Preview</small><span className={s.buy}>Add to bag +</span><span className={s.buy}>Added ✓</span></div>
      </div> : <div className={s.preview} data-mobile={mode==="Mobile"}>
        <div className={s.detail}>
          <ProductPhoto product={chair}/>
          <div>
            <b className={s.logo}>forma.</b>
            <h3>{chair.name}</h3>
            <strong>{money(chair.price)}</strong>
            <p>A softly upholstered seat with a low profile and a solid oak base.</p>
            <p>Finish · Natural oak</p>
            <details><summary>Product details</summary>Woven fabric · 72 cm wide · 78 cm deep</details>
            <button className={s.buy} aria-pressed={added} onClick={() => setAdded(!added)}>{added ? "Added ✓ · Remove from bag" : "Add to bag +"}</button>
            <small>Product preview only · No orders</small>
          </div>
        </div>
      </div>}
    </div>
  </div>;
}
