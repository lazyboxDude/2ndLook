"use client";

import PriceCard from "@/components/PriceCard";
import { catalogMessages, useCatalog } from "@/lib/catalog-context";

export default function BrandDeals({ brandSlugs }: { brandSlugs: string[] }) {
  const { state, deals } = useCatalog();
  const list = deals.filter((p) => brandSlugs.includes(p.brandSlug));

  if (list.length === 0) {
    return (
      <p className="mt-4 text-sm text-muted">
        {state !== "ready"
          ? catalogMessages[state]
          : brandSlugs.length === 0
            ? "Sobald du Marken folgst, tauchen hier ihre Deals auf."
            : "Von deinen Marken gibt es gerade keine Deals."}
      </p>
    );
  }

  return (
    <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((p) => (
        <PriceCard key={p.slug} product={p} />
      ))}
    </div>
  );
}
