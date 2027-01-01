import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { siteUrl } from "@/lib/site";

// Only finished journal posts (those with publishedIso) are submitted. The older
// posts are still outlines; the feed and product pages require a login.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    { url: `${siteUrl}/blog` },
    ...blogPosts
      .filter((post) => post.publishedIso)
      .map((post) => ({ url: `${siteUrl}/blog/${post.slug}`, lastModified: post.publishedIso })),
  ];
}
