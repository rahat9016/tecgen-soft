import type { Metadata } from "next";

import { CONTACT } from "@/src/lib/contact";

/**
 * Public origin of the deployed agency site, e.g. `https://example.com` (no trailing slash).
 * Set NEXT_PUBLIC_BASE_URL per environment — canonicals, Open Graph URLs, the sitemap and
 * JSON-LD are absolute only when it is set; without it they stay relative or are left out.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL?.trim().replace(/\/+$/, "") || undefined;

export const SITE_NAME = "Tecgen Soft";

export const SITE_TITLE =
  "Tecgen Soft - Web & Software Development Company in Bangladesh";

export const SITE_DESCRIPTION =
  "Ready-made websites for hotels, gadget shops, fashion stores and turf businesses in Bangladesh — monthly subscription from ৳899 with hosting, SSL, updates and support included. Live in 1 day.";

/** Shared Open Graph fields — a page's own `openGraph` replaces the parent's, so pages spread this in. */
export const AGENCY_OPEN_GRAPH = {
  type: "website",
  siteName: SITE_NAME,
  locale: "bn_BD",
} satisfies Metadata["openGraph"];


export function absoluteUrl(path: string) {
  return SITE_URL ? `${SITE_URL}${path}` : undefined;
}

/** "৳১,২৯৯" → 1299 — the catalogue writes prices in Bengali digits. */
export function priceAmount(price: string) {
  const latin = price.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));
  return Number(latin.replace(/\D/g, ""));
}

const ORGANIZATION_ID = absoluteUrl("/#organization");

/** Only facts shown on the site itself: name, logo, contact channels and "Dhaka, Bangladesh". */
export const ORGANIZATION_JSON_LD = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  url: absoluteUrl("/"),
  logo: absoluteUrl("/tecgen-logo.png"),
  email: CONTACT.email,
  telephone: CONTACT.phoneHref.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  sameAs: [CONTACT.facebookHref],
};

/** Reference to the organization node by @id when the site URL is known, else inline it. */
export const ORGANIZATION_REF = ORGANIZATION_ID
  ? { "@id": ORGANIZATION_ID }
  : ORGANIZATION_JSON_LD;
