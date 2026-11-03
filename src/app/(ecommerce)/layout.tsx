import type { Metadata } from "next";

import StoreHeader from "@/src/components/store/Header/StoreHeader";
import StoreFooter from "@/src/components/store/Footer/StoreFooter";
import CartInit from "@/src/components/store/CartInit";

export const metadata: Metadata = {
  // Portfolio demo with sample data — keep it out of search results, but let crawlers follow its links.
  robots: { index: false, follow: true },
};

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <CartInit />
      <StoreHeader />
      {children}
      <StoreFooter />
    </div>
  );
}
