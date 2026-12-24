import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/site-data";
import { SOLUTIONS } from "@/lib/solutions";
import { LEGAL_DOCUMENTS, LEGAL_ORDER } from "@/lib/legal/documents";
import { CookiePreferencesButton } from "@/components/privacy/CookieConsent";

const company = [
  { label: "About NairobiX", href: "/about" },
  { label: "How We Work", href: "/about#how-we-work" },
  { label: "Insights", href: "/insights" },
  { label: "Opportunity Network", href: "/partnership" },
];
const resources = [
  { label: "Workspace", href: "https://portal.nairobix.com", external: true },
  { label: "FAQs", href: "/#faq", external: false },
  { label: "Contact", href: "/contact", external: false },
];
const linkClass = "inline-block py-2 text-sm leading-6 text-[var(--text-secondary)] transition-colors hover:text-white";
const headingClass = "mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-tertiary)]";

export function SiteFooter() {
  const social = ["LinkedIn", "Instagram", "Facebook"].flatMap((name) => SOCIAL_LINKS.filter((link) => link.label === name));
  return (
    <footer className="border-t border-white/10 bg-[#030304]">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_0.9fr_0.8fr_0.7fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" aria-label="NairobiX home" className="inline-flex items-center gap-2 text-white">
              <Image src="/images/NairobiX-logo.png" alt="" width={32} height={32} className="h-7 w-auto object-contain" />
              <span className="text-xl font-bold">Nairobi<span className="text-[var(--color-primary)]">X</span></span>
            </Link>
            <p className="mt-5 text-sm font-semibold text-white">Growth &amp; Digital Transformation Partner</p>
            <p className="mt-2 max-w-xs text-sm leading-7 text-[var(--text-secondary)]">Helping businesses grow and transform through marketing and technology.</p>
          </div>
          <div><p className={headingClass}>Solutions</p><ul>{SOLUTIONS.map((item) => <li key={item.id}><Link className={linkClass} href={`/solutions/${item.id}`}>{item.title}</Link></li>)}</ul></div>
          <div><p className={headingClass}>Company</p><ul>{company.map((item) => <li key={item.href}><Link className={linkClass} href={item.href}>{item.label}</Link></li>)}</ul></div>
          <div><p className={headingClass}>Resources</p><ul>{resources.map((item) => <li key={item.href}>{item.external ? <a className={linkClass} href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a> : <Link className={linkClass} href={item.href}>{item.label}</Link>}</li>)}</ul></div>
          <div><p className={headingClass}>Connect</p><ul>{social.map((item) => <li key={item.label}><a className={linkClass} href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a></li>)}<li><a className={linkClass} href={`mailto:${CONTACT_EMAIL}`}>Email</a></li></ul></div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-[var(--text-tertiary)] lg:flex-row lg:items-center lg:justify-between">
          <p>© {new Date().getFullYear()} NairobiX. A brand of Zelqorin Technologies.</p>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-5">
            {LEGAL_ORDER.map((key) => <Link key={key} href={LEGAL_DOCUMENTS[key].href} className="py-2 transition-colors hover:text-white">{LEGAL_DOCUMENTS[key].title}</Link>)}
            <CookiePreferencesButton className="py-2 transition-colors hover:text-white" />
          </nav>
        </div>
      </div>
    </footer>
  );
}
