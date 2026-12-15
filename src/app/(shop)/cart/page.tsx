"use client";

import React from "react";
import { useCartStore, useCartTotal, useSelectedCount } from "@/store/useCartStore";
import { Trash2, ArrowRight, Plus, Minus, Check } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { FormMessage } from "@/components/ui/Field";
import { Page } from "@/components/ui/Page";
import PageHeader from "@/components/ui/PageHeader";
import { headingClasses } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    updateItemSize,
    toggleSelectItem,
    toggleSelectAll
  } = useCartStore();
  const selectedCount = useSelectedCount();
  const cartTotal = useCartTotal();
  const router = useRouter();

  const selectedItems = cart.filter((item) => item.selected);
  const hasMissingSizes = selectedItems.some((item) => !item.selectedSize);
  const allSelected = cart.length > 0 && cart.every((item) => item.selected);

  return (
    <Page>
      <PageHeader
        title="Your Cart"
        intro="Select items to proceed to checkout."
        back={{ href: "/store", label: "Continue Shopping" }}
      />

      {cart.length === 0 ? (
        <EmptyState
          title="Your cart is currently empty."
          action={{ href: "/store", label: "Shop Collection" }}
        />
      ) : (
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3 lg:gap-16">
          <div className="space-y-8 lg:col-span-2">
            {/* Select All Bar */}
            <div className="flex items-center justify-between border-b border-neutral-200 pb-2">
              <button
                type="button"
                role="checkbox"
                aria-checked={allSelected}
                onClick={() => toggleSelectAll(!allSelected)}
                className="group flex min-h-11 cursor-pointer items-center gap-3"
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center border-2 transition-all ${allSelected ? "border-black bg-black" : "border-neutral-300 group-hover:border-black"}`}
                >
                  {allSelected && <Check size={14} className="text-white" strokeWidth={4} />}
                </span>
                <span className="text-xs font-black uppercase tracking-widest">
                  {allSelected ? "Deselect All" : "Select All Items"} ({cart.length})
                </span>
              </button>
            </div>

            {cart.map((item, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                key={`${item.id}-${item.selectedSize}`}
                className={`group flex flex-col gap-4 border-b border-neutral-200 pb-8 transition-opacity sm:flex-row sm:gap-8 ${!item.selected ? "opacity-60" : "opacity-100"}`}
              >
                {/* Selection Checkbox */}
                <div className="flex items-center">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={item.selected}
                    aria-label={`Select ${item.name}`}
                    onClick={() => toggleSelectItem(item.id, item.selectedSize)}
                    className="group/check -ml-2.5 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center"
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center border-2 transition-all ${item.selected ? "border-black bg-black" : "border-neutral-300 group-hover/check:border-black"}`}
                    >
                      {item.selected && <Check size={14} className="text-white" strokeWidth={4} />}
                    </span>
                  </button>
                </div>

                <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100 sm:w-48">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(min-width: 640px) 192px, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-grow flex-col justify-between sm:py-2">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="mb-1 text-2xs font-bold uppercase tracking-widest text-neutral-500">
                          {item.category}
                        </p>
                        <h2 className={headingClasses("card")}>{item.name}</h2>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${item.name} from cart`}
                        onClick={() => removeFromCart(item.id, item.selectedSize)}
                        className="-mr-2.5 -mt-2.5 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-neutral-400 transition-colors hover:text-red-600"
                      >
                        <Trash2 size={20} aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-2xs font-black uppercase tracking-widest">
                      <span className="border border-neutral-200 bg-neutral-50 px-3 py-1">
                        PRICE: ₱{item.price.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
                      </span>
                      {item.selectedSize ? (
                        <span className="bg-black px-3 py-1 text-white">
                          SIZE: {item.selectedSize}
                        </span>
                      ) : (
                        <div className="flex flex-wrap items-center gap-1">
                          <span className="mr-2 animate-pulse text-xs text-red-600">
                            SELECT SIZE:
                          </span>
                          {["S", "M", "L", "XL", "2XL", "3XL"].map((size) => (
                            <button
                              type="button"
                              key={size}
                              aria-label={`Size ${size}`}
                              onClick={() => updateItemSize(item.id, item.selectedSize, size)}
                              className="flex h-11 w-11 items-center justify-center border border-neutral-300 text-xs font-black transition-all hover:border-black"
                            >
                              {size}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <p className="max-w-md text-sm leading-relaxed text-neutral-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <div className="flex items-center border-2 border-black">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1, item.selectedSize)
                        }
                        className="flex h-11 w-11 items-center justify-center border-r border-black transition-colors hover:bg-neutral-50"
                      >
                        <Minus size={14} aria-hidden="true" />
                      </button>
                      <span className="w-12 text-center text-sm font-black">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1, item.selectedSize)
                        }
                        className="flex h-11 w-11 items-center justify-center border-l border-black transition-colors hover:bg-neutral-50"
                      >
                        <Plus size={14} aria-hidden="true" />
                      </button>
                    </div>

                    <p className="text-sm font-black">
                      ITEM TOTAL: ₱
                      {(item.price * item.quantity).toLocaleString("en-PH", {
                        minimumFractionDigits: 2
                      })}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="h-fit space-y-6 border border-neutral-200 bg-neutral-50 p-6 md:p-8 lg:sticky lg:top-32">
            <h2 className="border-b border-neutral-200 pb-4 text-xs font-black uppercase tracking-[0.3em]">
              Order Summary
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between gap-4 text-xs font-bold uppercase tracking-widest">
                <span className="text-neutral-500">Selected Items</span>
                <span className="text-black">{selectedCount}</span>
              </div>
              <div className="flex justify-between gap-4 text-xs font-bold uppercase tracking-widest">
                <span className="text-neutral-500">Shipping</span>
                <span className="text-right text-black">Calculated at Checkout</span>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-neutral-200 pt-4">
                <span className="text-xs font-black uppercase tracking-widest">
                  Total Selection
                </span>
                <span className="font-display text-xl font-black italic tracking-tighter">
                  ₱{cartTotal.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            {selectedCount === 0 && (
              <FormMessage tone="warning">Please select at least one item</FormMessage>
            )}

            {hasMissingSizes && (
              <FormMessage tone="error">Select sizes for all selected items</FormMessage>
            )}

            <div className="flex flex-col gap-3">
              <Button
                disabled={selectedCount === 0 || hasMissingSizes}
                onClick={() => router.push("/checkout")}
                className="w-full"
              >
                Checkout Selected <ArrowRight size={16} aria-hidden="true" />
              </Button>

              <Button href="/store" variant="secondary" className="w-full">
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
      )}
    </Page>
  );
}
