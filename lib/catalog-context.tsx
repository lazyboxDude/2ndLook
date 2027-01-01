"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { createClient } from "@/lib/supabase/client";
import { PRODUCT_COLUMNS, toProduct, type Product, type ProductRow } from "@/lib/products";

type Catalog = {
  state: "loading" | "ready" | "error";
  /** Alle Produkte, auch solche, die gerade kein Deal sind (Watchlist, Produktseite). */
  products: Product[];
  /** Nur Produkte, die die Rabattregeln erfüllen. */
  deals: Product[];
};

const CatalogContext = createContext<Catalog>({ state: "loading", products: [], deals: [] });

// Wird im Browser geladen: Preise sind sofort aktuell, und die Seiten bleiben
// statisch (serverseitiges Rendern sprengte das Cloudflare-Limit, Error 1102).
export function CatalogProvider({ children }: { children: ReactNode }) {
  const supabase = useMemo(() => createClient(), []);
  const [state, setState] = useState<Catalog["state"]>(supabase ? "loading" : "error");
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    supabase
      .from("products")
      .select(PRODUCT_COLUMNS)
      .order("created_at", { ascending: false })
      .overrideTypes<ProductRow[], { merge: false }>()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          console.error("Katalog konnte nicht geladen werden", error);
          setState("error");
          return;
        }
        setProducts(data.map(toProduct));
        setState("ready");
      });
    return () => {
      active = false;
    };
  }, [supabase]);

  const value = useMemo(
    () => ({ state, products, deals: products.filter((p) => p.isDeal) }),
    [state, products],
  );
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  return useContext(CatalogContext);
}

export const catalogMessages = {
  loading: "Deals werden geladen …",
  error: "Die Deals konnten gerade nicht geladen werden. Bitte versuche es später nochmals.",
  ready: "Erste Deals folgen bald.",
};
