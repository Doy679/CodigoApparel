"use client";

import React from "react";
import { useCartStore, useCartTotal } from "@/store/useCartStore";
import { motion } from "framer-motion";
import { Banknote, CheckCircle2, ShieldCheck, Truck, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FIELD_INPUT } from "@/components/ui/Field";
import { Page } from "@/components/ui/Page";
import PageHeader from "@/components/ui/PageHeader";
import { headingClasses } from "@/components/ui/SectionHeading";
import Image from "next/image";
import DeliveryAnimation from "@/components/DeliveryAnimation";
import { useCheckout } from "@/hooks/useCheckout";

export default function CheckoutPage() {
  const { cart, clearSelectedItems } = useCartStore();
  const cartTotal = useCartTotal();

  // Only checkout items that are selected
  const selectedItems = cart.filter((item) => item.selected);

  const {
    isProcessing,
    isSuccess,
    showAnimation,
    formData,
    setFormData,
    regionData,
    provinceData,
    cityData,
    barangayData,
    handleRegionChange,
    handleProvinceChange,
    handleCityChange,
    handleSubmit,
    useCredits,
    setUseCredits,
    maxCredits
  } = useCheckout(selectedItems, cartTotal, clearSelectedItems);

  if (showAnimation) {
    return <DeliveryAnimation />;
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center space-y-8"
        >
          <div className="flex justify-center">
            <CheckCircle2 size={80} className="text-black" />
          </div>
          <div className="space-y-4">
            <h1 className={headingClasses("row")}>Order Decoded</h1>
            <p className="font-medium text-neutral-600">
              Your package is being prepared for the street. You will receive a confirmation email
              shortly.
            </p>
          </div>
          <Button href="/" className="w-full">
            Back to Home
          </Button>
        </motion.div>
      </div>
    );
  }

  if (selectedItems.length === 0 && !isSuccess) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 gap-6">
        <h1 className={`${headingClasses("card")} text-center text-neutral-500`}>
          No items selected for checkout
        </h1>
        <Button href="/cart">Back to Cart</Button>
      </div>
    );
  }

  return (
    <Page>
      <PageHeader title="Checkout" back={{ href: "/cart", label: "Back to cart" }} />

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-16">
        {/* Shipping Form */}
        <form onSubmit={handleSubmit} className="space-y-12">
          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
              <h2 className="text-xs font-black uppercase tracking-[0.3em]">
                Shipping Information
              </h2>
              <div className="flex items-center gap-2 text-2xs font-black uppercase tracking-widest text-neutral-500">
                <MapPin size={12} />
                Philippines
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                required
                aria-label="First Name"
                placeholder="First Name"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className={FIELD_INPUT}
              />
              <input
                required
                aria-label="Last Name"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className={FIELD_INPUT}
              />
              <input
                required
                aria-label="Email Address"
                placeholder="Email Address"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`${FIELD_INPUT} md:col-span-2`}
              />

              {/* Region Selection */}
              <select
                aria-label="Region"
                required
                className={`${FIELD_INPUT} md:col-span-2 appearance-none cursor-pointer`}
                value={formData.regionCode}
                onChange={handleRegionChange}
              >
                <option value="" disabled>
                  Select Region
                </option>
                {regionData.map((region) => (
                  <option key={region.region_code} value={region.region_code}>
                    {region.region_name}
                  </option>
                ))}
              </select>

              {/* Province Selection */}
              <select
                aria-label="Province"
                required
                disabled={!formData.regionCode}
                className={`${FIELD_INPUT} appearance-none cursor-pointer disabled:opacity-30`}
                value={formData.provinceCode}
                onChange={handleProvinceChange}
              >
                <option value="" disabled>
                  Select Province
                </option>
                {provinceData.map((province) => (
                  <option key={province.province_code} value={province.province_code}>
                    {province.province_name}
                  </option>
                ))}
              </select>

              {/* City Selection */}
              <select
                aria-label="City / Municipality"
                required
                disabled={!formData.provinceCode}
                className={`${FIELD_INPUT} appearance-none cursor-pointer disabled:opacity-30`}
                value={formData.cityCode}
                onChange={handleCityChange}
              >
                <option value="" disabled>
                  Select City / Municipality
                </option>
                {cityData.map((city) => (
                  <option key={city.city_code} value={city.city_code}>
                    {city.city_name}
                  </option>
                ))}
              </select>

              {/* Barangay Selection */}
              <select
                aria-label="Barangay"
                required
                disabled={!formData.cityCode}
                className={`${FIELD_INPUT} appearance-none cursor-pointer disabled:opacity-30`}
                value={formData.barangay}
                onChange={(e) => setFormData({ ...formData, barangay: e.target.value })}
              >
                <option value="" disabled>
                  Select Barangay
                </option>
                {barangayData.map((brgy) => (
                  <option key={brgy.brgy_code} value={brgy.brgy_name}>
                    {brgy.brgy_name}
                  </option>
                ))}
              </select>

              <input
                required
                aria-label="Postal Code"
                placeholder="Postal Code"
                className={FIELD_INPUT}
                value={formData.postalCode}
                onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
              />
              <input
                required
                aria-label="Street Address / House No."
                placeholder="Street Address / House No."
                value={formData.streetAddress}
                onChange={(e) => setFormData({ ...formData, streetAddress: e.target.value })}
                className={`${FIELD_INPUT} md:col-span-2`}
              />
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-xs font-black uppercase tracking-[0.3em] border-b border-neutral-100 pb-4">
              Payment Method
            </h2>
            <div className="p-6 border-2 border-black flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Banknote size={24} aria-hidden="true" />
                <span className="text-xs font-black uppercase tracking-widest">
                  Cash on Delivery
                </span>
              </div>
              <div className="w-4 h-4 rounded-full border-4 border-black bg-white"></div>
            </div>
            <p className="text-sm text-neutral-600">
              Secure encrypted checkout. Your data remains private.
            </p>
          </div>

          <Button type="submit" disabled={isProcessing} className="w-full">
            {isProcessing ? "PROCESSING CODE..." : "CONFIRM ORDER"}
          </Button>
        </form>

        {/* Order Summary */}
        <div className="space-y-8 border border-neutral-200 bg-neutral-50 p-6 md:p-8">
          <h2 className="text-xs font-black uppercase tracking-[0.3em] border-b border-neutral-200 pb-4">
            Order Summary ({selectedItems.length})
          </h2>

          <div className="space-y-6">
            {selectedItems.map((item) => (
              <div key={item.id + item.selectedSize} className="flex gap-4">
                <div className="relative aspect-[3/4] w-16 shrink-0 overflow-hidden bg-neutral-200">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-grow flex flex-col justify-center">
                  <h3 className="font-display text-sm font-black uppercase italic tracking-tight">
                    {item.name}
                  </h3>
                  <p className="text-2xs font-bold uppercase tracking-widest text-neutral-500">
                    QTY: {item.quantity} {item.selectedSize && `| SIZE: ${item.selectedSize}`}
                  </p>
                  <p className="mt-1 text-sm font-black">
                    ₱
                    {(item.price * item.quantity).toLocaleString("en-PH", {
                      minimumFractionDigits: 2
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4 pt-8 border-t border-neutral-200">
            <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-neutral-500">
              <span>Shipping</span>
              <span>FREE</span>
            </div>

            {maxCredits > 0 && (
              <div className="pt-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black uppercase tracking-widest text-neutral-500">
                    Culture Credits Available: {maxCredits}
                  </span>
                  <Button
                    variant="link"
                    onClick={() =>
                      setUseCredits(
                        useCredits > 0 ? 0 : Math.min(maxCredits, Math.floor(cartTotal))
                      )
                    }
                  >
                    {useCredits > 0 ? "Remove" : "Apply Max"}
                  </Button>
                </div>
                {useCredits > 0 && (
                  <div className="flex justify-between text-xs font-black uppercase tracking-widest text-black">
                    <span>Credits Applied</span>
                    <span>-₱{useCredits.toLocaleString()}</span>
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-between text-lg font-display font-black uppercase italic tracking-tighter border-t border-neutral-200 pt-4">
              <span>Total</span>
              <span>
                ₱{(cartTotal - useCredits).toLocaleString("en-PH", { minimumFractionDigits: 2 })}
              </span>
            </div>

            <p className="text-right text-2xs font-bold uppercase tracking-widest text-neutral-500">
              You will earn ₱{Math.floor((cartTotal - useCredits) * 0.05).toLocaleString()} Culture
              Credits
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-8">
            <div className="flex items-center gap-3 text-2xs font-black uppercase tracking-widest text-neutral-500">
              <ShieldCheck size={16} />
              Authentic Code
            </div>
            <div className="flex items-center gap-3 text-2xs font-black uppercase tracking-widest text-neutral-500">
              <Truck size={16} />
              Tracked Shipping
            </div>
          </div>
        </div>
      </div>
    </Page>
  );
}
