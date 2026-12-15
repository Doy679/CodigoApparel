import ProductCard from "./ProductCard";
import type { Product } from "@/data/products";

// The one product grid rule for every listing: 2 columns on phones, 3 on tablets, 4 from lg.
export const PRODUCT_GRID_CLASSES =
  "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-8 md:gap-x-6 md:gap-y-12";

export default function ProductList({ products }: { products: Product[] }) {
  return (
    <div className={PRODUCT_GRID_CLASSES}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
