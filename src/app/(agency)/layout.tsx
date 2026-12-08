import type { Metadata } from "next";

import {
  AGENCY_OPEN_GRAPH,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
} from "@/src/lib/site";

// Agency site only (/, /solutions/*, /work/*, /blog/*) — the demo apps keep their own titles without this suffix.
export const metadata: Metadata = {
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  openGraph: AGENCY_OPEN_GRAPH,
  twitter: { card: "summary_large_image" },
};

export default function AgencyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
