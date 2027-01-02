"use client";

import { useRef, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import s from "./marketing.module.css";

export function IndexEntry({ number, title, children }: {
  number: string;
  title: string;
  children: ReactNode;
}) {
  const timer = useRef<number | undefined>(undefined);
  const cancel = () => window.clearTimeout(timer.current);
  return (
    <details name="capability" open={number === "01"}>
      <summary
        onPointerMove={event => {
          // Scrolling the index under a stationary pointer must not select a service.
          if (event.pointerType !== "mouse" || (!event.movementX && !event.movementY)) return;
          if (!matchMedia("(min-width: 960px)").matches) return;
          const item = event.currentTarget.parentElement as HTMLDetailsElement;
          cancel();
          timer.current = window.setTimeout(() => {
            if (item.isConnected && item.matches(":hover")) item.open = true;
          }, 220);
        }}
        onPointerLeave={cancel}
        onClick={event => {
          cancel();
          const item = event.currentTarget.parentElement as HTMLDetailsElement;
          if (matchMedia("(min-width: 960px)").matches) {
            if (item.open) event.preventDefault();
          } else if (!item.open) {
            requestAnimationFrame(() => item.scrollIntoView({block: "start", behavior: "instant"}));
          }
        }}
      >
        <span className={s.number}>{number}</span>{title}<ArrowRight aria-hidden size={21}/>
      </summary>
      {children}
    </details>
  );
}
