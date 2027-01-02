"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { engagement, pillars } from "@/lib/navigation";
import { SkipToContent } from "@/components/skip-to-content";
import { Button } from "@/components/ui/Button";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobile, setMobile] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [collapsed, setCollapsed] = useState<string[]>([]);
  const toggle = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);

  function close() {
    setCollapsed([]);
    setMobile(false);
    setExpanded(false);
  }

  useEffect(() => {
    if (!mobile && !expanded) return;
    const desktop = matchMedia("(min-width: 64rem)");
    function dismiss(event: Event) {
      const target = event.target as Node;
      if (!navigation.current?.contains(target) && !toggle.current?.contains(target)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      close();
      (mobile ? toggle : trigger).current?.focus();
    }
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [mobile, expanded]);

  useEffect(() => {
    if (!mobile) return;
    navigation.current?.scrollTo(0, 0);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("nairobix:mobile-nav", { detail: { open: true } }));
    return () => {
      document.body.style.overflow = previous;
      window.dispatchEvent(new CustomEvent("nairobix:mobile-nav", { detail: { open: false } }));
    };
  }, [mobile]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#030304]/80 backdrop-blur-xl">
      <SkipToContent />
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link prefetch={false} href="/" className="-my-2 flex items-center gap-2 py-2 text-white" aria-label="NairobiX home">
          <Image
            src="/images/NairobiX-logo.png"
            alt=""
            width={32}
            height={32}
            loading="eager"
            className="h-7 w-auto object-contain sm:h-8 lg:h-9"
          />
          <span className="text-lg font-bold sm:text-xl lg:text-2xl">Nairobi<span className="text-[var(--color-primary)]">X</span></span>
        </Link>
        <button ref={toggle} type="button" aria-label={mobile ? "Close navigation" : "Open navigation"}
          aria-expanded={mobile} aria-controls="main-navigation"
          className="grid size-11 place-items-center text-white lg:hidden"
          onClick={() => mobile ? close() : setMobile(true)}>
          {mobile ? <X /> : <Menu />}
        </button>
        <nav ref={navigation} id="main-navigation" aria-label="Main navigation"
          onClick={(event) => { if ((event.target as Element).closest("a")) close(); }}
          className={`absolute inset-x-0 top-full max-h-[calc(100dvh-70px)] overflow-y-auto overscroll-contain border-y border-white/10 bg-[#09090b] px-5 pt-3 pb-8 text-lg font-medium text-white motion-safe:transition-[opacity,visibility] lg:static lg:flex lg:max-h-none lg:items-center lg:gap-9 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:text-sm lg:visible lg:opacity-100 ${mobile ? "visible opacity-100" : "invisible opacity-0"}`}>
          <div className="relative" onBlur={(event) => {
            if (!mobile && !event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
          }}>
            <button ref={trigger} type="button" aria-expanded={expanded} aria-controls="solutions-menu"
              onClick={() => setExpanded(!expanded)}
              className="flex min-h-12 w-full items-center justify-between gap-2 hover:text-[var(--color-primary)]">
              Solutions <ChevronDown aria-hidden size={16} className={`motion-safe:transition-transform ${expanded ? "rotate-180" : ""}`} />
            </button>
            <div id="solutions-menu" inert={!expanded}
              className={`grid motion-safe:transition-[grid-template-rows,opacity,visibility] motion-safe:duration-200 lg:absolute lg:top-[calc(100%+12px)] lg:-left-36 lg:w-[32rem] lg:rounded-xl lg:border lg:border-white/10 lg:bg-[#0b0b0d] ${expanded ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden text-sm">
                <div className="lg:grid lg:grid-cols-[.85fr_1.15fr] lg:divide-x lg:divide-white/10 lg:py-6">
                  {pillars.map(({ title, links }) => {
                    const open = !mobile || !collapsed.includes(title);
                    const id = `solutions-${title.toLowerCase()}`;
                    return (
                      <div key={title} className="px-2 lg:px-7">
                        <div className="font-mono text-xs uppercase tracking-[.18em] text-[var(--color-primary)] lg:mb-2">
                          {mobile ? (
                            <button type="button" aria-expanded={open} aria-controls={id}
                              className="flex min-h-11 w-full items-center justify-between uppercase"
                              onClick={() => setCollapsed(open ? [...collapsed, title] : collapsed.filter(item => item !== title))}>
                              {title}
                              <ChevronDown aria-hidden size={14} className={`motion-safe:transition-transform ${open ? "rotate-180" : ""}`} />
                            </button>
                          ) : title}
                        </div>
                        <div id={id} hidden={!open}>
                          {links.map(({ href, label }) => (
                            <Link key={href} href={href} className="flex min-h-11 items-center text-white/85 transition-colors hover:text-[var(--color-primary)]">{label}</Link>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <Link href="/solutions" className="block border-t border-white/10 px-2 py-4 hover:text-[var(--color-primary)] focus-visible:outline-offset-[-3px] lg:px-7">
                  View all solutions <span aria-hidden className="ml-2 text-[var(--color-primary)]">→</span>
                </Link>
              </div>
            </div>
          </div>
          {["About", "Insights"].map(label => {
            const href = "/" + label.toLowerCase();
            return <Link key={href} prefetch={false} href={href} aria-current={pathname === href ? "page" : href === "/insights" && pathname.startsWith("/insights/") ? "location" : undefined}
              className="block border-t border-white/10 py-4 transition-colors hover:text-[var(--color-primary)] aria-[current]:text-[var(--color-primary)] lg:border-0 lg:py-3">{label}</Link>;
          })}
          <Button href={engagement.href} size="md" className="mt-4 gap-3 lg:mt-0">
            {engagement.label} <ArrowUpRight aria-hidden size={17} />
          </Button>
        </nav>
      </div>
    </header>
  );
}
