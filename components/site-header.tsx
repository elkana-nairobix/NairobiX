"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { SkipToContent } from "@/components/skip-to-content";
import { SOLUTION_PILLARS } from "@/lib/solutions";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const solutionsButtonRef = useRef<HTMLButtonElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("nairobix:mobile-nav", { detail: { open: mobileOpen } }));
    return () => { window.dispatchEvent(new CustomEvent("nairobix:mobile-nav", { detail: { open: false } })); };
  }, [mobileOpen]);

  useEffect(() => {
    if (!solutionsOpen && !mobileOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (mobileOpen) {
        setMobileOpen(false);
        mobileButtonRef.current?.focus();
      } else {
        setSolutionsOpen(false);
        solutionsButtonRef.current?.focus();
      }
    }
    function onPointer(event: PointerEvent) {
      if (solutionsOpen && !menuRef.current?.contains(event.target as Node)) setSolutionsOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [solutionsOpen, mobileOpen]);

  const close = () => { setMobileOpen(false); setSolutionsOpen(false); };
  const navLink = (href: string) => `py-3 text-sm font-medium transition-colors hover:text-white ${pathname === href || pathname.startsWith(`${href}/`) ? "text-[var(--color-primary)]" : "text-[var(--text-secondary)]"}`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#030304]/90 backdrop-blur-xl">
      <SkipToContent />
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" onClick={close} className="-my-2 flex items-center gap-2 py-2 text-white" aria-label="NairobiX home">
          <Image src="/images/NairobiX-logo.png" alt="" width={32} height={32} preload className="h-7 w-auto object-contain sm:h-8 lg:h-9" />
          <span className="text-lg font-bold sm:text-xl lg:text-2xl">Nairobi<span className="text-[var(--color-primary)]">X</span></span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main navigation">
          <div ref={menuRef} className="relative" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setSolutionsOpen(false); }}>
            <button ref={solutionsButtonRef} type="button" aria-expanded={solutionsOpen} aria-controls="solutions-menu" onClick={() => setSolutionsOpen((open) => !open)} className={`${navLink("/solutions")} inline-flex min-h-11 items-center gap-1.5`}>
              Solutions <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform motion-reduce:transition-none ${solutionsOpen ? "rotate-180" : ""}`} />
            </button>
            {solutionsOpen && (
              <div id="solutions-menu" className="absolute left-1/2 top-full w-[540px] -translate-x-1/2 pt-2">
                <div className="rounded-xl border border-white/10 bg-[#0b0b0d] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                  <div className="grid grid-cols-2 gap-8">
                    {SOLUTION_PILLARS.map((group) => <div key={group.title}>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-primary)]">{group.title}</p>
                      <ul className="mt-3 space-y-1">{group.solutions.map((item) => <li key={item.id}><Link href={`/solutions/${item.id}`} onClick={close} className="-mx-2 block rounded-md px-2 py-2 text-sm text-[var(--text-secondary)] transition-colors hover:bg-white/5 hover:text-white focus-visible:text-white">{item.title}</Link></li>)}</ul>
                    </div>)}
                  </div>
                  <Link href="/solutions" onClick={close} className="mt-5 block border-t border-white/10 pt-5 text-sm font-semibold text-[var(--color-primary)] hover:text-white">Explore all solutions <span aria-hidden="true">→</span></Link>
                </div>
              </div>
            )}
          </div>
          <Link href="/about" className={navLink("/about")}>About</Link>
          <Link href="/insights" className={navLink("/insights")}>Insights</Link>
        </nav>

        <Link href="/contact" className="hidden min-h-11 items-center rounded-full bg-[var(--color-primary)] px-5 text-sm font-semibold text-[var(--color-on-primary)] transition-colors hover:bg-[var(--color-primary-strong)] lg:inline-flex">Talk to us</Link>
        <button ref={mobileButtonRef} type="button" onClick={() => setMobileOpen((open) => !open)} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white lg:hidden" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} aria-controls="mobile-navigation">
          <span aria-hidden="true" className="flex flex-col gap-1.5"><span className="block h-0.5 w-5 bg-white" /><span className="block h-0.5 w-5 bg-white" /><span className="block h-0.5 w-5 bg-white" /></span>
        </button>
      </div>
      {mobileOpen && <nav id="mobile-navigation" aria-label="Mobile navigation" className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-white/10 bg-[#030304] lg:hidden">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
          <Link href="/solutions" onClick={close} className="block py-3 text-base font-semibold text-white">Solutions <span aria-hidden="true">→</span></Link>
          <div className="grid gap-5 border-l border-white/10 pb-4 pl-4 sm:grid-cols-2">
            {SOLUTION_PILLARS.map((group) => <div key={group.title}><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-primary)]">{group.title}</p><ul className="mt-2">{group.solutions.map((item) => <li key={item.id}><Link href={`/solutions/${item.id}`} onClick={close} className="block py-2.5 text-sm text-[var(--text-secondary)] hover:text-white">{item.title}</Link></li>)}</ul></div>)}
          </div>
          <Link href="/about" onClick={close} className="block border-t border-white/10 py-3 text-base text-white">About</Link>
          <Link href="/insights" onClick={close} className="block border-t border-white/10 py-3 text-base text-white">Insights</Link>
          <Link href="/contact" onClick={close} className="mt-4 flex min-h-11 items-center justify-center rounded-full bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-[var(--color-on-primary)]">Talk to us</Link>
        </div>
      </nav>}
    </header>
  );
}
