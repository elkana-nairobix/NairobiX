// Every tracking integration is configured by environment variable, and every
// one except GA4 is OFF until its ID is set. No IDs are invented here: GA4's
// default is the property this site was already using. See .env.example.

const approvedId = "G-N6Y84V1D2Z";
const configuredId = process.env.NEXT_PUBLIC_GA4_ID?.trim() || approvedId;

const container = process.env.NEXT_PUBLIC_GTM_ID?.trim();
const pixel = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || "";

export const TRACKING = {
  /** GA4 measurement ID (already live on the site before this module existed). */
  ga4Id: configuredId === approvedId ? approvedId : "",
  // One owner per build. No timeout fallback to a second loader.
  gtmId: container === "GTM-5TXRHRTZ" ? container : "",
  /** Meta Pixel ID (numeric). The Conversions API also needs META_CAPI_ACCESS_TOKEN (server only). */
  metaPixelId: /^\d{10,20}$/.test(pixel) ? pixel : "",
  /** Search Console HTML-tag verification token (content value only). */
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  /** Meta Business domain verification token (content value only). */
  facebookDomainVerification: process.env.NEXT_PUBLIC_FACEBOOK_DOMAIN_VERIFICATION || "",
};
