"use client";

import { notFound, useRouter } from "next/navigation";
import Image from "next/image";
import { ShieldCheck, Truck, RefreshCw, Zap, ShoppingBag } from "lucide-react";
import ProductGrid from "@/components/ProductGrid";
import BackLink from "@/components/ui/BackLink";
import { Button } from "@/components/ui/Button";
import { FIELD_LABEL } from "@/components/ui/Field";
import { Page, PageLoading } from "@/components/ui/Page";
import SectionHeading from "@/components/ui/SectionHeading";
import SizeGuideModal from "@/components/SizeGuideModal";
import { useState, use } from "react";
import { useCartStore } from "@/store/useCartStore";
import { useProducts } from "@/hooks/useProducts";
import { toast } from "sonner";
import { useEffect as useGsapEffect, useRef } from "react";
import gsap from "gsap";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { products, loading } = useProducts();
  const product = products.find((p) => p.id === id);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [showSizeError, setShowSizeError] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const { addToCart, selectOnlyItem } = useCartStore();
  const imageContainerRef = useRef<HTMLDivElement>(null);

  useGsapEffect(() => {
    if (product?.isPremium && imageContainerRef.current) {
      const container = imageContainerRef.current;
      const shouldDisableTilt =
        window.matchMedia("(pointer: coarse)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (shouldDisableTilt) return;

      const rotateY = gsap.quickTo(container, "rotateY", { duration: 0.35, ease: "power2.out" });
      const rotateX = gsap.quickTo(container, "rotateX", { duration: 0.35, ease: "power2.out" });
      const scale = gsap.quickTo(container, "scale", { duration: 0.35, ease: "power2.out" });
      gsap.set(container, { transformStyle: "preserve-3d", willChange: "transform" });

      const handleMouseMove = (e: MouseEvent) => {
        const { left, top, width, height } = container.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;

        rotateY(x * 12);
        rotateX(-y * 12);
        scale(1.03);
      };

      const handleMouseLeave = () => {
        rotateY(0);
        rotateX(0);
        scale(1);
      };

      container.addEventListener("mousemove", handleMouseMove, { passive: true });
      container.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
        gsap.set(container, { clearProps: "transformStyle,willChange,rotateX,rotateY,scale" });
      };
    }
  }, [product]);

  if (loading) {
    return <PageLoading />;
  }

  if (!product) {
    notFound();
  }

  const allMedia = [product.image, ...(product.additionalImages || [])];
  if (product.videoUrl) allMedia.push(product.videoUrl);
  const currentMedia = activeImage || product.image;

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes && product.sizes.length > 0) {
      setShowSizeError(true);
      return;
    }
    setShowSizeError(false);
    addToCart(product, selectedSize);
    toast.success(`${product.name} added to cart.`);
    router.push("/cart");
  };

  const handleBuyNow = () => {
    if (!selectedSize && product.sizes && product.sizes.length > 0) {
      setShowSizeError(true);
      return;
    }
    setShowSizeError(false);
    addToCart(product, selectedSize);
    selectOnlyItem(product.id, selectedSize); // Ensure only this item is selected for checkout
    router.push("/checkout");
  };

  return (
    <>
      <Page flush>
        <BackLink label="Back" className="mb-6 md:mb-8" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
          {/* Product Images - Sticky on Desktop */}
          <div className="space-y-6 lg:sticky lg:top-32 h-fit" style={{ perspective: "1000px" }}>
            <div
              ref={imageContainerRef}
              className="relative aspect-[3/4] bg-neutral-100 overflow-hidden shadow-2xl transition-shadow"
            >
              {currentMedia.endsWith(".mp4") ? (
                <video
                  src={currentMedia}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="object-cover w-full h-full"
                />
              ) : (
                <Image
                  src={currentMedia}
                  alt={product.name}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-opacity duration-500"
                  loading="eager"
                  fetchPriority="high"
                />
              )}
            </div>

            {allMedia.length > 1 && (
              <div className="grid grid-cols-5 gap-4">
                {allMedia.map((media, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(media)}
                    className={`relative aspect-[3/4] bg-neutral-100 overflow-hidden border-2 transition-all cursor-pointer ${
                      currentMedia === media
                        ? "border-black"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    {media.endsWith(".mp4") ? (
                      <video
                        src={media}
                        muted
                        playsInline
                        preload="metadata"
                        className="object-cover w-full h-full opacity-70"
                      />
                    ) : (
                      <Image
                        src={media}
                        alt={`${product.name} detail ${idx}`}
                        fill
                        sizes="20vw"
                        className="object-cover"
                      />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col gap-8 h-fit">
            <div className="space-y-2">
              <SectionHeading
                as="h1"
                eyebrow={product.category}
                title={product.name}
                underline={false}
              />
              <p className="text-2xl font-black mt-4">
                ₱{product.price.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
              </p>
            </div>

            <div className="space-y-6">
              <p className="text-neutral-600 leading-relaxed font-medium">{product.description}</p>

              <ul className="space-y-2">
                {product.details.map((detail, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-sm font-bold uppercase tracking-tight text-neutral-500"
                  >
                    <div className="w-1.5 h-1.5 bg-black"></div>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 pt-4">
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <span className={FIELD_LABEL}>Select Size</span>
                  <div className="flex items-center gap-4">
                    {showSizeError && (
                      <span
                        role="alert"
                        className="animate-pulse text-xs font-black uppercase tracking-widest text-red-600"
                      >
                        Please select a size
                      </span>
                    )}
                    <Button variant="link" onClick={() => setIsSizeGuideOpen(true)}>
                      Size Guide
                    </Button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(product.sizes || ["S", "M", "L", "XL", "2XL", "3XL"]).map((size) => {
                    const isOutOfStock = product.stockPerSize && product.stockPerSize[size] === 0;
                    return (
                      <button
                        type="button"
                        key={size}
                        aria-pressed={selectedSize === size}
                        onClick={() => {
                          if (isOutOfStock) return;
                          setSelectedSize(size);
                          setShowSizeError(false);
                        }}
                        disabled={isOutOfStock}
                        className={`w-12 h-12 border-2 flex items-center justify-center text-xs font-black transition-all ${
                          isOutOfStock
                            ? "border-neutral-100 text-neutral-300 bg-neutral-50 cursor-not-allowed line-through"
                            : selectedSize === size
                              ? "border-black bg-black text-white cursor-pointer"
                              : "border-neutral-100 hover:border-black cursor-pointer"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="secondary" onClick={handleAddToCart} className="flex-1">
                  <ShoppingBag size={18} aria-hidden="true" />
                  Add to Cart
                </Button>
                <Button onClick={handleBuyNow} className="flex-1">
                  <Zap size={18} aria-hidden="true" className="fill-current" />
                  Buy Now
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-neutral-200 pt-8">
              <div className="flex flex-col items-center text-center gap-2">
                <Truck size={20} className="text-neutral-400" />
                <span className="text-2xs font-black uppercase tracking-widest">PH Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <RefreshCw size={20} className="text-neutral-400" />
                <span className="text-2xs font-black uppercase tracking-widest">7-Day Returns</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <ShieldCheck size={20} className="text-neutral-400" />
                <span className="text-2xs font-black uppercase tracking-widest">
                  Authentic Code
                </span>
              </div>
            </div>
          </div>
        </div>
      </Page>

      <ProductGrid title="You might also like" />
      <SizeGuideModal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
    </>
  );
}
