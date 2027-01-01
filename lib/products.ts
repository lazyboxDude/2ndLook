export type ProductStatus = "gefallen" | "geprueft" | "bald" | "vergriffen";
export type Incoterm = "DDP" | "DDU";

export type Product = {
  slug: string;
  name: string;
  category: "streetwear" | "duefte";
  price: number;
  wasPrice?: number;
  status: ProductStatus;
  /** Von der Datenbank berechnet: Mode ab 25 %, Düfte ab 15 % Rabatt. */
  isDeal: boolean;
  incoterm: Incoterm;
  url: string;
  affiliateUrl?: string;
  brand: string;
  brandSlug: string;
  retailer?: string;
  lastChecked: string;
  spec?: string;
  description?: string;
  material?: string;
};

export const PRODUCT_COLUMNS =
  "slug, name, category, price, was_price, status, is_deal, incoterm, url, affiliate_url, retailer_name, last_checked_at, spec, description, material, brands(name, slug), retailers(name)";

export type ProductRow = {
  slug: string;
  name: string;
  category: Product["category"];
  price: number;
  was_price: number | null;
  status: ProductStatus;
  is_deal: boolean;
  incoterm: Incoterm;
  url: string;
  affiliate_url: string | null;
  retailer_name: string | null;
  last_checked_at: string;
  spec: string | null;
  description: string | null;
  material: string | null;
  brands: { name: string; slug: string };
  retailers: { name: string } | null;
};

export function toProduct(row: ProductRow): Product {
  return {
    slug: row.slug,
    name: row.name,
    category: row.category,
    price: row.price,
    wasPrice: row.was_price !== null && row.was_price > row.price ? row.was_price : undefined,
    status: row.status,
    isDeal: row.is_deal,
    incoterm: row.incoterm,
    url: row.url,
    affiliateUrl: row.affiliate_url ?? undefined,
    brand: row.brands.name,
    brandSlug: row.brands.slug,
    retailer: row.retailers?.name ?? row.retailer_name ?? undefined,
    lastChecked: new Date(row.last_checked_at).toLocaleDateString("de-CH", { timeZone: "Europe/Zurich" }),
    spec: row.spec ?? undefined,
    description: row.description ?? undefined,
    material: row.material ?? undefined,
  };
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
  streetwear: "Slow Streetwear und Conscious Luxury. Nur Deals ab 25 % Rabatt.",
  duefte: "Nischendüfte ausgewählter Häuser. Nur Deals ab 15 % Rabatt.",
};

export function isProductCategory(value: string | undefined): value is ProductCategory {
  return value === "streetwear" || value === "duefte";
}
