import type { Metadata } from "next";

export const SITE_NAME = "NairobiX";
export const SITE_URL = "https://www.nairobix.com";

export const HOME_TITLE = "NairobiX | Growth & Digital Transformation Partner";
export const HOME_DESCRIPTION =
  "NairobiX helps businesses grow and transform through marketing and technology. Explore digital marketing, web solutions, AI, automation and connected business systems.";

/**
 * A page's own `openGraph` object replaces the root layout's file-convention
 * fallback rather than merging with it, so `opengraph-image.tsx` never gets
 * picked up once a page sets `openGraph.title`/`description`. Every page
 * built via `pageMetadata`/`homeMetadata` re-declares the same OG image here
 * instead, so it's included everywhere.
 */
function pageOgImage(path: string) {
  let route = "/opengraph-image";
  if (path === "/about") route = "/about/opengraph-image";
  else if (path === "/growth-systems" || path.startsWith("/solutions/")) route = "/growth-systems/opengraph-image";
  else if (path === "/industries" || path.startsWith("/industries/")) route = "/industries/opengraph-image";
  else if (path === "/case-studies" || path.startsWith("/case-studies/")) route = "/case-studies/opengraph-image";
  else if (path === "/insights" || path.startsWith("/insights/")) route = "/insights/opengraph-image";
  else if (path === "/contact") route = "/contact/opengraph-image";

  return {
    url: `${SITE_URL}${route}`,
    width: 1200,
    height: 630,
    alt: path === "/" ? "NairobiX — Growth and Digital Transformation Partner" : `NairobiX — ${path.replace(/^\/|\/$/g, "").replaceAll("-", " ")}`,
  };
}

/** Homepage metadata is a special case: its title is already the full, absolute
 * string (not run through the root layout's "%s | NairobiX" template), so it's
 * built separately from `pageMetadata` rather than reusing it. */
export function homeMetadata(): Metadata {
  return {
    title: { absolute: HOME_TITLE },
    description: HOME_DESCRIPTION,
    alternates: { canonical: "/" },
    openGraph: {
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      url: SITE_URL,
      siteName: SITE_NAME,
      type: "website",
      images: [pageOgImage("/")],
    },
    twitter: {
      card: "summary_large_image",
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      images: [pageOgImage("/").url],
    },
  };
}

/**
 * Builds a complete, self-contained Metadata object for a route.
 *
 * Next.js merges metadata across the segment tree shallowly, replacing
 * whole top-level keys (e.g. `openGraph`) rather than deep-merging them —
 * so a page that only sets `openGraph.title` silently loses the layout's
 * `siteName`/`type`/`url`. Building the full object per page here avoids
 * that footprint entirely, and keeps `<title>` (templated once by the root
 * layout) and `openGraph.title` (not templated) both correct.
 */
/**
 * Search results show roughly 155–160 characters of a description. Longer
 * copy is cut at the last full sentence that fits, or else at a word boundary.
 */
export function clampDescription(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const window = clean.slice(0, max);
  const sentenceEnd = Math.max(window.lastIndexOf(". "), window.lastIndexOf("? "), window.lastIndexOf("! "));
  if (sentenceEnd > 80) return window.slice(0, sentenceEnd + 1);
  return window.slice(0, window.lastIndexOf(" ")).replace(/[,;:—–-]$/, "") + "…";
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const fullTitle = `${title} | ${SITE_NAME}`;
  description = clampDescription(description);
  const ogImage = pageOgImage(path);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}
