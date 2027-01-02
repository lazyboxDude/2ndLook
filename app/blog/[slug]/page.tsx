import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPostBySlug, postCategoryLabel } from "@/lib/blog";
import { siteUrl } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  const title = post.seoTitle ?? post.title;
  const description = post.metaDescription ?? post.excerpt;
  const url = `/blog/${post.slug}`;
  return {
    title: `${title} – 2ndLook`,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "de_CH",
      siteName: "2ndLook",
      title,
      description,
      url,
      publishedTime: post.publishedIso,
      images: post.shareImage && [{ url: post.shareImage, width: 1200, height: 630, alt: post.cover?.alt }],
    },
    twitter: { card: post.shareImage ? "summary_large_image" : "summary" },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const jsonLd = post.publishedIso && {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    alternativeHeadline: post.seoTitle,
    description: post.metaDescription ?? post.excerpt,
    image: post.shareImage && `${siteUrl}${post.shareImage}`,
    datePublished: post.publishedIso,
    inLanguage: "de-CH",
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
    author: { "@type": "Organization", name: "2ndLook", url: siteUrl },
    publisher: { "@type": "Organization", name: "2ndLook", url: siteUrl },
  };

  return (
    <div className="mx-auto max-w-[840px] px-6 py-10 md:px-16 md:py-14">
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      <nav className="text-sm text-muted">
        <Link href="/blog">Journal</Link> / <span className="font-medium text-foreground">{post.title}</span>
      </nav>

      <span className="mt-6 block text-xs font-bold uppercase text-muted-light">
        {postCategoryLabel(post)} · {post.publishedAt}
        {post.readMinutes ? ` · ${post.readMinutes} Min Lesezeit` : ""}
      </span>
      <h1 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">{post.title}</h1>

      {post.disclosure && (
        <p className="mt-6 border border-line bg-surface p-4 text-sm leading-relaxed text-muted">
          <strong className="text-foreground">Werbung:</strong> {post.disclosure}
        </p>
      )}

      {post.cover ? (
        <figure className="mt-8">
          <Image src={post.cover.image} alt={post.cover.alt} width={1900} height={900} unoptimized priority className="h-auto w-full" />
          {post.cover.credit && <figcaption className="mt-2 text-xs text-muted">{post.cover.credit}</figcaption>}
        </figure>
      ) : (
        <div className="mt-8 aspect-[19/9] w-full bg-placeholder" />
      )}

      <div className="mt-8 flex flex-col gap-5">
        {post.content.map((block, i) => {
          if (typeof block === "string") {
            return (
              <p key={i} className="text-[15px] leading-relaxed text-muted">
                {block}
              </p>
            );
          }
          if ("heading" in block) {
            return (
              <h2 key={i} className="mt-5 font-serif text-2xl font-medium tracking-tight text-foreground">
                {block.heading}
              </h2>
            );
          }
          if ("image" in block) {
            return <Image key={i} src={block.image} alt={block.alt} width={1900} height={900} unoptimized className="h-auto w-full" />;
          }
          return (
            <div key={i} className="flex flex-col gap-2 border-l-2 border-line pl-4 text-[15px] leading-relaxed text-muted">
              <p>
                <strong className="text-foreground">Für wen:</strong> {block.forWhom}
              </p>
              <p>
                <strong className="text-foreground">Preis:</strong> {block.price}
              </p>
            </div>
          );
        })}
      </div>

      {post.pullQuote && (
        <blockquote className="mt-8 border-l-4 border-primary pl-4 text-xl font-semibold leading-snug text-foreground">
          „{post.pullQuote}“
        </blockquote>
      )}

      {post.sources && (
        <section className="mt-12 border-t border-line pt-6 text-sm text-muted">
          <h2 className="font-bold text-foreground">Quellen</h2>
          <ul className="mt-3 flex flex-col gap-1.5">
            {post.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}
