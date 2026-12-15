"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Eye, Zap, ShoppingBag } from "lucide-react";
import { Product } from "@/data/products";
import { motion } from "framer-motion";
import { useCartStore } from "@/store/useCartStore";
import { toast } from "sonner";
import QuickViewModal from "./QuickViewModal";
import { useRouter } from "next/navigation";

const IMAGE_SIZES = "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw";

// 44px tall, 11px label: the minimum comfortable tap target and text size.
const ACTION_BUTTON =
  "min-h-11 px-1 py-1.5 text-2xs font-black uppercase tracking-wider leading-none transition-colors flex flex-col items-center justify-center gap-1 cursor-pointer border border-black";

export default function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const { addToCart, selectOnlyItem } = useCartStore();
  const hoverImage =
    product.hoverImage && product.hoverImage !== product.image ? product.hoverImage : null;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (product.sizes && product.sizes.length > 0) {
      // If it has sizes, prompt quick view instead so they can choose
      setIsQuickViewOpen(true);
      toast("Please select a size first.");
      return;
    }

    addToCart(product);
    toast.success(`${product.name} added to cart.`);
    router.push("/cart");
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (product.sizes && product.sizes.length > 0) {
      // If it has sizes, prompt quick view instead so they can choose
      setIsQuickViewOpen(true);
      toast("Please select a size first.");
      return;
    }

    addToCart(product);
    selectOnlyItem(product.id); // Only this item for checkout
    router.push("/checkout");
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsQuickViewOpen(true);
  };

  return (
    <>
      {/*
        Three stacked rows: image, text, actions. On wide screens with a mouse the actions
        move into the image row and only show on hover or keyboard focus. On phones and
        touch tablets they stay visible under the text.
      */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="group relative grid grid-cols-1 content-start gap-y-3 md:gap-y-4"
      >
        <Link
          href={`/product/${product.id}`}
          className="col-start-1 row-start-1 relative aspect-[3/4] overflow-hidden bg-neutral-100 transition-all duration-500 ease-in-out block"
        >
          {/* Main Image */}
          <div
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${hoverImage ? "group-hover:opacity-0" : ""}`}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes={IMAGE_SIZES}
              className="object-cover"
            />
          </div>

          {hoverImage && (
            <div className="absolute inset-0 bg-neutral-300 opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100">
              <Image
                src={hoverImage}
                alt={`${product.name} - Hover View`}
                fill
                sizes={IMAGE_SIZES}
                className="object-cover"
              />
            </div>
          )}

          {/* Labels */}
          {product.isNew && (
            <div className="absolute top-2 left-2 md:top-4 md:left-4 z-10">
              <span className="bg-black text-white text-2xs font-black uppercase tracking-widest px-2 py-1 md:px-3 md:py-1.5">
                New Drop
              </span>
            </div>
          )}
        </Link>

        <div className="col-start-1 row-start-2 flex flex-col gap-1 px-0.5 md:px-1">
          <p className="text-2xs text-neutral-400 font-bold uppercase tracking-widest">
            {product.category}
          </p>
          <div className="flex flex-col gap-0.5 lg:flex-row lg:justify-between lg:items-start lg:gap-3">
            <h3 className="text-sm font-display font-black uppercase tracking-tighter leading-tight hover:opacity-60 transition-opacity italic">
              {/* Padding with a matching negative margin: a 44px tap area without moving the text. */}
              <Link href={`/product/${product.id}`} className="-my-3.5 inline-block py-3.5">
                {product.name}
              </Link>
            </h3>
            <p className="text-sm font-bold tracking-tight text-neutral-900 lg:shrink-0">
              ₱{product.price.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="col-start-1 row-start-3 flex gap-1.5 hover-desktop:row-start-1 hover-desktop:self-end hover-desktop:z-10 hover-desktop:p-2 hover-desktop:lg:p-4 hover-desktop:opacity-0 hover-desktop:transition-opacity hover-desktop:duration-300 hover-desktop:group-hover:opacity-100 hover-desktop:group-focus-within:opacity-100">
          <button
            type="button"
            onClick={handleAddToCart}
            title="Add to Cart"
            aria-label={`Add ${product.name} to cart`}
            className={`${ACTION_BUTTON} flex-1 bg-white text-black hover:bg-neutral-100`}
          >
            <ShoppingBag size={14} aria-hidden="true" />
            <span>+ Cart</span>
          </button>
          <button
            type="button"
            onClick={handleBuyNow}
            title="Buy Now"
            aria-label={`Buy ${product.name} now`}
            className={`${ACTION_BUTTON} flex-1 bg-black text-white hover:bg-neutral-800`}
          >
            <Zap size={14} className="fill-white" aria-hidden="true" />
            <span>Buy Now</span>
          </button>
          <button
            type="button"
            onClick={handleQuickView}
            title="Quick View"
            aria-label={`Quick view ${product.name}`}
            className="hidden lg:flex min-h-11 min-w-11 items-center justify-center bg-white text-black border border-black hover:bg-neutral-100 transition-colors cursor-pointer"
          >
            <Eye size={16} aria-hidden="true" />
          </button>
        </div>
      </motion.div>

      <QuickViewModal
        product={product}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
      />
    </>
  );
}
