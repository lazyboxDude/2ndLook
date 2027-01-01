import ProductView from "@/components/ProductView";

export default async function ProductPage({ params }: PageProps<"/produkt/[slug]">) {
  const { slug } = await params;
  return <ProductView slug={slug} />;
}
