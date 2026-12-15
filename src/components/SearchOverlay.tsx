"use client";

import EmptyState from "@/components/ui/EmptyState";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";
import ProductList from "./ProductList";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const { products } = useProducts();

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return [];

    return products.filter((p) => {
      const haystack = `${p.name} ${p.category} ${p.description}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [products, query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[200] bg-white flex flex-col"
        >
          <div className="container mx-auto flex h-full flex-col px-4 py-6 md:px-8 md:py-10">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <span className="text-2xs font-black uppercase tracking-[0.4em] text-neutral-500">
                Search The Collective
              </span>
              <button
                type="button"
                aria-label="Close search"
                onClick={onClose}
                className="-mr-3 flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-neutral-100"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {/* Compact Search Input */}
            <div className="relative mb-12">
              <input
                ref={inputRef}
                type="text"
                aria-label="Search products"
                placeholder="SEARCH PRODUCTS..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent border-b-2 border-black py-4 md:py-6 text-2xl md:text-4xl font-display font-black uppercase italic tracking-tighter placeholder:text-neutral-300 focus:outline-none transition-all"
              />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 text-neutral-200">
                <Search size={24} className="md:w-8 md:h-8" />
              </div>
            </div>

            {/* Results Section */}
            <div className="flex-grow overflow-y-auto custom-scrollbar pr-2">
              {query && filteredProducts.length > 0 ? (
                <ProductList products={filteredProducts} />
              ) : query ? (
                <EmptyState title={`No decodes found for "${query}"`} />
              ) : (
                <div className="flex flex-col gap-6">
                  <p className="border-b border-neutral-200 pb-2 text-2xs font-black uppercase tracking-widest text-neutral-500">
                    Trending Keywords
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {["CORDUROY", "ACID WASH", "TOPS", "BEST SELLERS", "NEW DROPS"].map((tag) => (
                      <button
                        type="button"
                        key={tag}
                        onClick={() => setQuery(tag)}
                        className="min-h-11 border border-neutral-300 px-5 text-xs font-black uppercase tracking-widest transition-all duration-300 hover:bg-black hover:text-white"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
