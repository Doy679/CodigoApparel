import type { Product } from "@/data/products";

/** Where a product row gets its products from. */
export type ProductRowSource = "new-drops" | "best-sellers" | "all";

/**
 * New Drops and Best Sellers each read their own flag, so the two rows can never show the same
 * list by accident. No product is flagged as a best seller yet, so that row is empty for now.
 */
export function selectRowProducts(products: Product[], source: ProductRowSource): Product[] {
  if (source === "new-drops") return products.filter((product) => product.isNew);
  if (source === "best-sellers") return products.filter((product) => product.isBestSeller);
  return products;
}
