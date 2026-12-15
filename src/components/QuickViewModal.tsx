"use client";

import { Button } from "@/components/ui/Button";
import { FIELD_LABEL } from "@/components/ui/Field";
import { motion, AnimatePresence } from "framer-motion";
import { X, Zap, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { Product } from "@/data/products";
import { useCartStore } from "@/store/useCartStore";
import { toast } from "sonner";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
  const router = useRouter();
  const { addToCart, selectOnlyItem } = useCartStore();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  if (!product) return null;

  const closeModal = () => {
    setSelectedSize(null);
    onClose();
  };

  const handleAddToCart = () => {
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      toast.error("Please select a size");
      return;
    }

    addToCart(product, selectedSize || undefined);
    toast.success(`${product.name} added to cart.`);
    closeModal();
    router.push("/cart");
  };

  const handleBuyNow = () => {
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      toast.error("Please select a size");
      return;
    }

    addToCart(product, selectedSize || undefined);
    selectOnlyItem(product.id, selectedSize || undefined); // Only this item for checkout
    closeModal();
    router.push("/checkout");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl max-h-[90vh] bg-white z-[101] overflow-hidden flex flex-col md:flex-row shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close quick view"
              onClick={closeModal}
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center border border-neutral-200 bg-white text-black transition-colors hover:bg-neutral-100"
            >
              <X size={20} aria-hidden="true" />
            </button>

            <div className="relative w-full md:w-1/2 aspect-square md:aspect-auto">
              {product.videoUrl ? (
                <video
                  src={product.videoUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="object-cover w-full h-full"
                />
              ) : (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              )}
            </div>

            <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto flex flex-col">
              <div className="mb-auto">
                <p className="mb-2 text-2xs font-bold uppercase tracking-widest text-neutral-500">
                  {product.category}
                </p>
                <h2 className="text-3xl md:text-5xl font-display font-black uppercase tracking-tighter italic leading-none mb-4">
                  {product.name}
                </h2>
                <p className="text-xl font-bold tracking-tight mb-8">
                  ₱{product.price.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
                </p>

                <div className="mb-8">
                  <p className="text-sm text-neutral-600 mb-6 font-medium leading-relaxed">
                    {product.description}
                  </p>
                  <ul className="space-y-2">
                    {product.details.map((detail, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.1em] text-neutral-500"
                      >
                        <div className="w-1.5 h-1.5 bg-black" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                {product.sizes && product.sizes.length > 0 && (
                  <div className="mb-8">
                    <p className={`${FIELD_LABEL} mb-3`}>Select Size</p>
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((size) => {
                        const isOutOfStock =
                          product.stockPerSize && product.stockPerSize[size] === 0;
                        return (
                          <button
                            type="button"
                            key={size}
                            aria-pressed={selectedSize === size}
                            onClick={() => {
                              if (isOutOfStock) return;
                              setSelectedSize(size);
                            }}
                            disabled={isOutOfStock}
                            className={`w-12 h-12 flex items-center justify-center text-xs font-black uppercase transition-all border-2 ${
                              isOutOfStock
                                ? "border-neutral-100 text-neutral-300 bg-neutral-50 cursor-not-allowed line-through"
                                : selectedSize === size
                                  ? "bg-black text-white border-black cursor-pointer"
                                  : "bg-white text-black border-neutral-100 hover:border-black cursor-pointer"
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-3 border-t border-neutral-200 pt-8">
                <Button variant="secondary" onClick={handleAddToCart} className="w-full">
                  <ShoppingBag size={16} aria-hidden="true" />
                  Add to Cart
                </Button>
                <Button onClick={handleBuyNow} className="w-full">
                  <Zap size={16} aria-hidden="true" className="fill-current" />
                  Buy Now
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
