import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./GrowthBreakdown.module.css";

const ink = "#191b1d";
const accent = "var(--color-primary)";

function Drawing({ children, label }: { children: ReactNode; label: string }) {
  return (
    <Reveal className={styles.drawing}>
      <svg role="img" aria-label={label} viewBox="0 0 480 220" fill="none" stroke="#949da5" strokeWidth="1.4">
        <g stroke="#50565b" strokeWidth="1">
          <path d="M12 20V8h12m432 0h12v12M12 200v12h12m432 0h12v-12" />
          <path d="M12 110H468M240 8v204" strokeDasharray="2 6" opacity=".65" />
          {Array.from({ length: 21 }, (_, i) => (
            <path key={i} d={`M${40 + i * 20} 8v3m0 198v3`} />
          ))}
        </g>
        {children}
      </svg>
    </Reveal>
  );
}

const audience = [
  [35, 62], [77, 89], [96, 35], [124, 64], [151, 27], [185, 52], [221, 28],
  [277, 37], [320, 60], [353, 27], [386, 78], [431, 52], [454, 93],
  [29, 145], [64, 176], [101, 131], [138, 168], [162, 116], [197, 190],
  [269, 181], [305, 144], [349, 189], [378, 133], [414, 171], [442, 129],
];

export function Reach() {
  return (
    <Drawing label="A signal reaches a few nearby people while a wider audience remains beyond it.">
      {[88, 132, 178].map((r) => (
        <ellipse key={r} cx="240" cy="110" rx={r} ry={r * 0.49} stroke="#41474b" strokeDasharray="3 5" />
      ))}
      {audience.map(([x, y], i) => (
        <circle key={x} cx={x} cy={y} r={i % 3 ? 3 : 5} fill={i % 3 ? "#858d94" : ink} stroke="#a5abb0" />
      ))}
      <g stroke={accent}>
        <g className={styles.signal}>
          <circle cx="240" cy="110" r="61" fill={accent} fillOpacity=".045" />
          <circle cx="240" cy="110" r="39" opacity=".45" />
          <path d="M191 82 240 110 289 93M240 110l-26 39m26-39 16-45" />
          {[[191,82], [289,93], [214,149], [256,65]].map(([x,y]) => (
            <circle key={x} cx={x} cy={y} r="5" fill={accent} />
          ))}
        </g>
        <circle cx="240" cy="110" r="15" fill={ink} />
        <circle cx="240" cy="110" r="7" fill={accent} />
      </g>
    </Drawing>
  );
}

export function Presence() {
  return (
    <Drawing label="An expanding frame leaves a small website and mobile layout behind.">
      <g className={styles.expand}>
        <rect x="61" y="29" width="358" height="162" rx="4" stroke="#7b8288" strokeDasharray="5 5" />
        <path d="M61 51V29h22m314 0h22v22M61 169v22h22m314 0h22v-22" stroke={accent} strokeWidth="2.5" />
        <path d="M61 56h358M104 56v135m272-135v135" stroke="#454b50" />
        <path d="m125 83-34-31m0 13V52h13m244 31 34-31m-13 0h13v13m-257 72-34 31v-13m0 13h13m244-31 34 31h-13m13 0v-13" stroke={accent} />
      </g>
      <rect x="144" y="60" width="169" height="103" rx="6" fill={ink} />
      <path d="M144 79h169m-158-9h4m4 0h4m4 0h4m-31 78h169m-85 15v13m-24 0h48" />
      <rect x="157" y="90" width="62" height="46" fill="#31363a" stroke="none" />
      <path d="m158 131 21-21 12 11 10-10 17 17M229 95h55m-55 10h41m-41 10h48" />
      <path d="M229 130h26" stroke={accent} strokeWidth="5" />
      <rect x="288" y="87" width="50" height="91" rx="7" fill="#111314" stroke="#c0c7cc" />
      <path d="M307 94h12m-23 44h34m-34 8h25m-25 8h31m-20 16h12" />
      <rect x="296" y="102" width="34" height="28" fill="#363b40" stroke="none" />
    </Drawing>
  );
}

export function Repetition() {
  return (
    <Drawing label="Copies of the same task move through three handoffs and return to the start.">
      {[68, 201, 334].map((x) => (
        <g key={x} transform={`translate(${x} 43)`}>
          {[10, 5, 0].map((offset) => (
            <rect key={offset} x={offset} y={offset} width="68" height="88" rx="4" fill={ink} />
          ))}
          <path d="M12 16h25m-25 9h43M27 42h28M27 57h22M27 72h25" />
          <path d="M12 38h8v8h-8zm0 15h8v8h-8zm0 15h8v8h-8z" stroke={accent} />
        </g>
      ))}
      <path d="M146 91h55m78 0h55m-145-6 7 6-7 6m133-12 7 6-7 6" />
      <path d="M373 142v22q0 17-17 17H124q-17 0-17-17v-16m-7 7 7-8 7 8" stroke={accent} strokeDasharray="5 3" />
      <circle className={styles.task} r="5" fill={accent} stroke={ink} />
    </Drawing>
  );
}

export function Fragments() {
  return (
    <Drawing label="Four disconnected records contain parts of a single picture that do not line up.">
      {[
        { x: 63, y: 27, rotate: -5, side: 1, down: 1 },
        { x: 410, y: 43, rotate: 4, side: -1, down: 1 },
        { x: 84, y: 188, rotate: 3, side: 1, down: -1 },
        { x: 394, y: 192, rotate: -4, side: -1, down: -1 },
      ].map(({ x, y, rotate, side, down }) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${rotate}) scale(${side} ${down})`}>
          <g className={styles.fragment}>
            <rect width="142" height="69" rx="4" fill={ink} stroke="#727a82" />
            <path d="M12 15h36m-36 10h58m-58 10h46m-46 10h54" stroke="#747c84" />
            <path d="M84 69a58 58 0 0 1 58-58M96 69a46 46 0 0 1 46-46" stroke="#b4bcc2" />
            <path d="M108 69a34 34 0 0 1 34-34" stroke={accent} strokeWidth="3" />
            <circle cx="142" cy="35" r="3" fill={accent} stroke={accent} />
          </g>
        </g>
      ))}
      <circle cx="240" cy="110" r="22" stroke="#8d969d" strokeDasharray="3 5" />
      <path d="M232 110h16m-8-8v16" stroke={accent} />
    </Drawing>
  );
}
