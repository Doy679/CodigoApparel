"use client";

import { useMemo } from "react";
import ProductList, { PRODUCT_GRID_CLASSES } from "./ProductList";
import { useProducts } from "@/hooks/useProducts";
import { selectRowProducts, type ProductRowSource } from "@/lib/productRows";
import { Button } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Section";
import SectionHeading, { SECTION_HEADING_GAP } from "@/components/ui/SectionHeading";

interface ProductGridProps {
  title: string;
  /** Which products the row shows. */
  source?: ProductRowSource;
  /** Render nothing at all when the row has no products (and while it is loading). */
  hideWhenEmpty?: boolean;
}

export default function ProductGrid({
  title,
  source = "all",
  hideWhenEmpty = false
}: ProductGridProps) {
  const { products, loading, error } = useProducts();
  const filteredProducts = useMemo(() => selectRowProducts(products, source), [products, source]);

  if (hideWhenEmpty && (loading || filteredProducts.length === 0)) {
    return null;
  }

  if (loading) {
    return (
      <Section>
        <Container>
          <div className={PRODUCT_GRID_CLASSES}>
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="space-y-4">
                <div className="aspect-[3/4] bg-neutral-100 animate-pulse" />
                <div className="h-3 w-1/2 bg-neutral-100 animate-pulse" />
                <div className="h-4 w-3/4 bg-neutral-100 animate-pulse" />
              </div>
            ))}
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <Section>
      <Container>
        {/* Title left, link right. On narrow screens the link drops under the title. */}
        <div
          className={`flex flex-wrap items-end justify-between gap-x-8 gap-y-2 ${SECTION_HEADING_GAP}`}
        >
          <SectionHeading size="row" title={title} />
          <Button variant="link" href="/store">
            View All Products
          </Button>
        </div>

        {error && (
          <p className="mb-8 text-sm text-neutral-500">
            Live catalog unavailable. Showing saved products.
          </p>
        )}

        <ProductList products={filteredProducts} />

        {filteredProducts.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-sm font-medium text-neutral-500">No products available right now.</p>
          </div>
        )}
      </Container>
    </Section>
  );
}
