export type ProductStatus = "gefallen" | "geprueft" | "bald" | "vergriffen";

export type Product = {
  slug: string;
  name: string;
  category: "streetwear" | "duefte";
  price: number;
  wasPrice?: number;
  status: ProductStatus;
  retailer?: string;
  /** Link zum Produkt beim Händler */
  url?: string;
  brandSlug?: string;
  lastChecked?: string;
  spec?: string;
  description?: string;
  material?: string;
};

// Nur echte, geprüfte Produkte eintragen. Keine Platzhalter: alles hier ist live sichtbar.
export const products: Product[] = [];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatChf(amount: number): string {
  return `CHF ${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
}

export type ProductCategory = Product["category"];

export const categoryLabels: Record<ProductCategory, string> = {
  streetwear: "2Wear",
  duefte: "2Scent",
};

export const categoryIntros: Record<ProductCategory, string> = {
  streetwear:
    "Slow Streetwear und Conscious Luxury: Hoodies, Jacken, Hosen und Basics.",
  duefte:
    "Nischendüfte ausgewählter Häuser.",
};

export function isProductCategory(value: string | undefined): value is ProductCategory {
  return value === "streetwear" || value === "duefte";
}
