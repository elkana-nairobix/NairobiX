import Image from "next/image";
import { Search } from "lucide-react";
import s from "./marketing.module.css";

const channels = [
  ["Social", "Create interest."],
  ["Search", "Capture existing demand."],
  ["Website", "Turn interest into action."],
  ["Email", "Build lasting relationships."],
];

function Wordmark() {
  return <div className={s.brand}>
    <svg width="42" height="28" viewBox="0 0 42 28" fill="none" stroke="currentColor" aria-hidden>
      <path d="M1 25h40M5 21h32M11 17a10 10 0 0 1 20 0"/>
      {Array.from({length:13},(_,i)=><path key={i} transform={`rotate(${i*15-90} 21 17)`} d="M21 5V0"/>)}
    </svg>
    Fernwake Coffee
  </div>;
}

export function Campaign() {
  return (
    <fieldset className={s.campaign}>
      <legend className="sr-only">Explore campaign channels</legend>
      {channels.map(([name, purpose], i) => (
        <label key={name}>
          <input type="radio" name="channel" defaultChecked={!i} className="sr-only"/>
          {name}<span>{purpose}</span>
        </label>
      ))}
      <div className={s.stage}>
        <Image fill sizes="(max-width:700px) 100vw, (min-width:1280px) 620px, 51vw" src="/images/solutions/coffee.webp" alt="Leaf-shaped latte art in a black coffee cup."/>
        <div className={s.social}>
          <Wordmark/>
          <strong>Good mornings start here.</strong>
          <p>Freshly roasted coffee for slow mornings.</p>
          <small>@fernwakecoffee</small>
        </div>
        <div className={s.search}>
          <div><Search size={18} aria-hidden/> freshly roasted coffee beans</div>
          <small>Sponsored · fernwake.example</small>
          <h3>Fernwake Coffee — Freshly roasted beans</h3>
          Good mornings start here. Find your roast, from bright and fruity to rich and chocolatey.
        </div>
        <div className={s.website}>
          <Wordmark/>
          <strong>Good mornings start here.</strong>
          <span>Explore our coffees →</span>
        </div>
        <div className={s.email}>
          <Wordmark/>
          <small>THE SUNDAY LETTER</small>
          <strong>Good mornings start here.</strong>
          <p>Back for another brew? Bring out the sweetness in your beans with our pour-over guide.</p>
          <u>Read the guide →</u>
        </div>
      </div>
      <p>Illustrative campaign. Not client work or campaign results.</p>
    </fieldset>
  );
}
