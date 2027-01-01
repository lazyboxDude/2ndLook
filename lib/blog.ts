export type BlogCategory = "streetwear" | "sneaker" | "duefte" | "ratgeber" | "markt";

export type BlogPost = {
  slug: string;
  category: BlogCategory;
  categoryLabel: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readMinutes?: number;
  content: string[];
  pullQuote?: string;
};

// Nur fertige Artikel eintragen: alles hier ist live sichtbar.
export const blogPosts: BlogPost[] = [];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function postCategoryLabel(post: BlogPost): string {
  if (post.category === "streetwear") return "2Wear";
  if (post.category === "duefte") return "2Scent";
  return post.categoryLabel;
}
