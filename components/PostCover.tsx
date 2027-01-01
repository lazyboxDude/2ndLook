import Image from "next/image";
import type { BlogPost } from "@/lib/blog";

/** Fills its positioned parent with the post's cover, or a plain placeholder. Decorative: the title is next to it. */
export default function PostCover({ post }: { post: BlogPost }) {
  if (!post.cover) return <div className="absolute inset-0 bg-placeholder" />;
  return <Image src={post.cover.thumbnail} alt="" fill unoptimized className="object-cover" />;
}
