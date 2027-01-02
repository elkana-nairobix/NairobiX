"use client";

import { measureAction } from "@/lib/measurement";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { NiaChat } from "@/components/nia/NiaChat";
import { NiaMark } from "@/components/nia/NiaMark";
import { NiaNote } from "@/components/nia/NiaNote";
import { useNiaPersonality } from "@/lib/useNiaPersonality";

export function NiaLauncher() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (isOpen) measureAction("nia_open", {});
  }, [isOpen]);
  const opener = useRef<HTMLElement | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [homeHeroVisible, setHomeHeroVisible] = useState(pathname === "/");
  const {
    buttonRef,
    glyphClass,
    bodyClass,
    wipePhase,
    isRolling,
    away,
    bubble,
    travelStyle,
    rotorStyle,
    onPointerEnter,
    onPointerLeave,
    onFocus,
    onBlur,
    triggerClickRoll,
  } = useNiaPersonality({ active: !isOpen && !mobileNavOpen, pathname });

  // Hide the floating bubble while the site header's mobile menu is open —
  // see the matching dispatch in components/site-header.tsx.
  useEffect(() => {
    const handleMobileNav = (event: Event) => {
      setMobileNavOpen((event as CustomEvent<{ open: boolean }>).detail.open);
    };
    window.addEventListener("nairobix:mobile-nav", handleMobileNav);
    return () => window.removeEventListener("nairobix:mobile-nav", handleMobileNav);
  }, []);

  // Keep the floating assistant clear of the homepage's first impression.
  useEffect(() => {
    if (pathname !== "/") return;

    const hero = document.querySelector<HTMLElement>("[data-nia-hide-launcher]");
    if (!hero) {
      const frame = requestAnimationFrame(() => setHomeHeroVisible(false));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(([entry]) => {
      setHomeHeroVisible(Boolean(entry?.isIntersecting));
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) {
      const source = opener.current;
      if (source) {
        (source.isConnected ? source : buttonRef.current)?.focus({ preventScroll: true });
        opener.current = null;
      }
      return;
    }

    // Only the full-screen mobile chat blocks interaction with the page.
    const panel = dialog.current;
    if (!panel) return;
    const mobile = window.matchMedia("(width < 40rem)");
    const showPanel = () => {
      if (panel.open) panel.close();
      if (mobile.matches) panel.showModal();
      else panel.show();
    };
    showPanel();
    mobile.addEventListener("change", showPanel);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      mobile.removeEventListener("change", showPanel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, buttonRef]);

  // Lets other components (e.g. "Talk to Nia" links) open the panel without
  // prop-drilling or a global store — see components/open-chat-button.tsx.
  useEffect(() => {
    const handleOpenRequest = (event: Event) => {
      if (event.target instanceof HTMLElement) opener.current = event.target;
      setIsOpen(true);
      dialog.current?.focus();
    };
    window.addEventListener("nia:open", handleOpenRequest);
    return () => window.removeEventListener("nia:open", handleOpenRequest);
  }, []);

  return (
    <>
      {isOpen ? (
        <dialog ref={dialog} aria-label="Nia" onCancel={() => setIsOpen(false)} className="fixed inset-0 z-50 m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-white sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[min(640px,calc(100vh-7rem))] sm:w-[400px]">
          <NiaChat onClose={() => setIsOpen(false)} />
        </dialog>
      ) : mobileNavOpen || (pathname === "/" && homeHeroVisible) ? null : (
        // A click-through, clipped stage the size of the viewport: Nia can roll
        // to (and past) its edges without ever creating page overflow or
        // touching layout — she only ever moves by transform.
        <div className="pointer-events-none fixed inset-0 z-50 overflow-clip">
          <div className="absolute bottom-5 right-5 sm:bottom-6 sm:right-6" style={travelStyle}>
            <div className={bodyClass}>
              <NiaNote text={bubble.text} visible={bubble.visible} />
              <button
                ref={buttonRef}
                type="button"
                onClick={(event) => {
                  opener.current = event.currentTarget;
                  triggerClickRoll(() => setIsOpen(true));
                }}
                onPointerEnter={onPointerEnter}
                onPointerLeave={onPointerLeave}
                onFocus={onFocus}
                onBlur={onBlur}
                aria-label="Open Nia, the NairobiX Growth Assistant"
                aria-expanded={false}
                className={`${away ? "pointer-events-none" : "pointer-events-auto"} flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary)] text-white shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition hover:bg-[var(--color-primary-strong)]`}
              >
                <span className="block" style={rotorStyle}>
                  <NiaMark
                    wipePhase={wipePhase}
                    className={`h-6 w-6 ${isRolling ? "animate-nia-roll" : glyphClass}`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
