import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// The NairobiX legal documents — one registry for routes, cross-links, the
// footer and metadata, so the three pages always point at each other
// correctly. Each document keeps its own last-updated date.

export type LegalDocumentKey = "privacy" | "terms" | "cookies";

export const LEGAL_DOCUMENTS: Record<
  LegalDocumentKey,
  { href: string; title: string; summary: string; lastUpdated: string; lastUpdatedISO: string; legacyHref?: string }
> = {
  privacy: {
    href: "/privacy-policy",
    title: "Privacy Policy",
    summary: "How we collect, use and protect your information.",
    lastUpdated: "2 January 2027",
    lastUpdatedISO: "2027-01-02",
    legacyHref: "/privacy",
  },
  terms: {
    href: "/terms-of-service",
    title: "Terms of Service",
    summary: "Understanding the terms that apply when you use our website and engage with NairobiX.",
    lastUpdated: "2 January 2027",
    lastUpdatedISO: "2027-01-02",
    legacyHref: "/terms",
  },
  cookies: {
    href: "/cookie-policy",
    title: "Cookie Policy",
    summary: "Understand how our website uses cookies and similar technologies, and how you can manage your preferences.",
    lastUpdated: "2 January 2027",
    lastUpdatedISO: "2027-01-02",
  },
};

export const LEGAL_ORDER: LegalDocumentKey[] = ["privacy", "terms", "cookies"];

/** Page metadata for a legal document, with the full brand line as the title. */
export function legalMetadata(key: LegalDocumentKey): Metadata {
  const doc = LEGAL_DOCUMENTS[key];
  const fullTitle = `${doc.title} | NairobiX`;
  const base = pageMetadata({ title: doc.title, description: doc.summary, path: doc.href });
  return {
    ...base,
    title: { absolute: fullTitle },
    robots: { index: false, follow: true },
    openGraph: { ...base.openGraph, title: fullTitle },
    twitter: { ...base.twitter, title: fullTitle },
  };
}
