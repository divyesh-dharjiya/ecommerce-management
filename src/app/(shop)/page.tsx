import type { Metadata } from "next";
import { Hero } from "@/features/home/components/hero";
import { CategoryRail } from "@/features/home/components/category-rail";
import { FlashDeals } from "@/features/home/components/flash-deals";
import { ProductShowcase } from "@/features/home/components/product-showcase";
import { RecentlyViewed } from "@/features/catalog/components/recently-viewed";

// The canonical lives here, not in the root layout, so it does not leak onto noindex pages.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryRail />
      <FlashDeals />
      <ProductShowcase />
      <RecentlyViewed />
    </>
  );
}
