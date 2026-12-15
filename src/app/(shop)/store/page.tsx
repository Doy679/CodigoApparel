"use client";

import { useMemo, useState } from "react";
import ProductList from "@/components/ProductList";
import { Button } from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { Page, PageLoading } from "@/components/ui/Page";
import PageHeader from "@/components/ui/PageHeader";
import { useProducts } from "@/hooks/useProducts";

export default function StorePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { products, loading } = useProducts();

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts = useMemo(() => {
    return activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);
  }, [activeCategory, products]);

  if (loading) {
    return <PageLoading />;
  }

  return (
    <Page>
      <PageHeader
        title="The Store"
        intro="Decoding style, one piece at a time."
        back={{ href: "/", label: "Back to home" }}
      >
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "primary" : "secondary"}
              aria-pressed={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>
      </PageHeader>

      {filteredProducts.length === 0 ? (
        <EmptyState title="No products found in this category." />
      ) : (
        <ProductList products={filteredProducts} />
      )}
    </Page>
  );
}
