"use client";

import Link from "next/link";
import { categoryIntros, categoryLabels, type ProductCategory } from "@/lib/products";
import { useCatalog } from "@/lib/catalog-context";
import { blogPosts, postCategoryLabel } from "@/lib/blog";
import PostCover from "@/components/PostCover";
import PriceCard from "@/components/PriceCard";

const categories: ProductCategory[] = ["streetwear", "duefte"];

export default function HomePage() {
  const { deals: allDeals } = useCatalog();
  const deals = allDeals.slice(0, 4);
  const posts = blogPosts.slice(0, 3);

  return (
    <>
      <section className="flex flex-col md:min-h-[520px] md:flex-row">
        <div
          aria-hidden="true"
          className="flex min-h-[240px] w-full items-end overflow-hidden bg-[#3a3835] p-6 md:w-[65%] md:p-14"
        >
          <span className="font-mono text-5xl font-bold leading-none text-surface sm:text-7xl md:text-[104px]">
            2NDLOOK
          </span>
        </div>
        <div className="flex w-full flex-col justify-center gap-5 bg-bg px-6 py-12 md:w-[35%] md:px-12">
          <h1 className="font-serif text-4xl font-medium leading-[1.1] tracking-tight text-foreground">
            Slow Streetwear und Nischendüfte, kuratiert für die Schweiz
          </h1>
          <p className="max-w-[400px] text-[15px] leading-relaxed text-muted">
            {deals.length > 0
              ? "Ausgewählte Deals mit Preisen in CHF."
              : "Wir bauen den Katalog gerade auf. Erste Deals folgen bald, mit Preisen in CHF."}
          </p>
        </div>
      </section>

      {deals.length > 0 ? (
        <section className="px-4 pt-14 md:px-16 md:pt-16">
          <div className="mx-auto max-w-[1440px]">
            <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground md:text-4xl">
              Im Preis reduziert
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-5">
              {deals.map((p) => (
                <PriceCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="px-4 pt-14 md:px-16 md:pt-16">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
            {categories.map((category) => (
              <Link
                key={category}
                href={`/feed?category=${category}`}
                className="border border-line bg-surface p-6 hover:border-foreground md:p-8"
              >
                <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground">
                  {categoryLabels[category]}
                </h2>
                <p className="mt-2 text-[15px] text-muted">{categoryIntros[category]}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="px-4 pt-14 md:px-16 md:pt-16">
          <div className="mx-auto max-w-[1440px]">
            <div className="flex items-end justify-between">
              <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground md:text-4xl">
                Aus dem Journal
              </h2>
              <Link href="/blog" className="flex min-h-11 items-center text-sm font-semibold text-foreground">
                Alle Artikel →
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {posts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="flex flex-col gap-3">
                  <div className="relative aspect-[3/2] w-full overflow-hidden"><PostCover post={post} /></div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                    {postCategoryLabel(post)} · Journal
                  </span>
                  <span className="font-serif text-2xl font-bold leading-tight tracking-tight text-foreground">
                    {post.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="pb-20" />
    </>
  );
}
