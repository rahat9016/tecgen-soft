import type { Metadata } from "next";

import AboutSection from "@/src/components/agency/AboutSection";
import AgencyFooter from "@/src/components/agency/AgencyFooter";
import AgencyHeader from "@/src/components/agency/AgencyHeader";
import AuroraBackground from "@/src/components/agency/AuroraBackground";
import FaqSection from "@/src/components/agency/FaqSection";
import FinalCta from "@/src/components/agency/FinalCta";
import Hero from "@/src/components/agency/Hero";
import HowItWorks from "@/src/components/agency/HowItWorks";
import JsonLd from "@/src/components/agency/JsonLd";
import PaymentGateways from "@/src/components/agency/PaymentGateways";
import PortfolioSection from "@/src/components/agency/PortfolioSection";
import SolutionsSection from "@/src/components/agency/SolutionsSection";
import TestimonialsSection from "@/src/components/agency/TestimonialsSection";
import WhyUsSection from "@/src/components/agency/WhyUsSection";
import {
  AGENCY_OPEN_GRAPH,
  ORGANIZATION_JSON_LD,
  ORGANIZATION_REF,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  absoluteUrl,
} from "@/src/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    ...AGENCY_OPEN_GRAPH,
    url: "/",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const jsonLd = {
  "@graph": [
    ORGANIZATION_JSON_LD,
    {
      "@type": "WebSite",
      name: SITE_NAME,
      url: absoluteUrl("/"),
      publisher: ORGANIZATION_REF,
    },
  ],
};

export default function RootPage() {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-[#0a0a0a] [&_section[id]]:scroll-mt-20">
      <JsonLd data={jsonLd} />
      <AuroraBackground />
      <AgencyHeader overlay />
      <main>
        <Hero />
        <PortfolioSection />
        <WhyUsSection />
        <SolutionsSection />
        <PaymentGateways
          title={
            <>
              সহজ ও নিরাপদ{" "}
              <span className="bg-linear-to-r from-indigo-300 via-[#8F87FF] to-indigo-400 bg-clip-text text-transparent">
                পেমেন্ট সুবিধা
              </span>
            </>
          }
          desc="কাস্টমারের কাছ থেকে সহজেই পেমেন্ট সংগ্রহ করতে যোগ করুন দেশের জনপ্রিয় সব পেমেন্ট গেটওয়ে।"
        />
        <HowItWorks />
        <AboutSection />
        <TestimonialsSection />
        <FaqSection />
        <FinalCta />
      </main>
      <AgencyFooter />
    </div>
  );
}
