"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import HeroMedia from "@/components/HeroMedia";
import { Button } from "@/components/ui/Button";
import { CONTAINER } from "@/components/ui/Section";

export default function Hero() {
  return (
    <section className="relative h-[100dvh] min-h-[600px] flex items-center portrait:items-end justify-center overflow-hidden bg-black text-white">
      <HeroMedia />

      {/* Upright screens show the clip full height, so the text sits low and leaves the shirt
          and its CODIGO patch clear. */}
      <div className={`${CONTAINER} relative z-10 text-center pt-16 portrait:pt-0 portrait:pb-16`}>
        <div className="space-y-4 landscape:space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.8, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xs md:text-sm font-bold tracking-[0.3em] uppercase opacity-80"
          >
            New Collection Drop
          </motion.p>

          <div className="relative inline-block landscape:mb-4">
            {/* Shadow Layer (Outline): decoration only, hidden from screen readers */}
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 0.2, y: 0 }}
              transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-7xl lg:text-9xl font-display font-black tracking-tighter uppercase italic leading-none block absolute -bottom-1 -right-1 md:-bottom-2 md:-right-2 text-transparent [webkit-text-stroke:1px_white] select-none pointer-events-none"
            >
              Street <br /> & Culture
            </motion.span>
            {/* Main Text Layer: the one h1 on the page */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-7xl lg:text-9xl font-display font-black tracking-tighter uppercase italic leading-none relative z-10"
            >
              Street <br /> & Culture
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-sm md:text-lg text-neutral-300 max-w-xl mx-auto font-medium tracking-wide"
          >
            Authentic apparel for the culture.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="pt-4 landscape:pt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button href="/store" tone="light" className="group">
              SHOP THE DROP
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="group-hover:translate-x-1 transition-transform"
              />
            </Button>
            <Button href="/about" variant="secondary" tone="light">
              OUR STORY
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex portrait:hidden flex-col items-center gap-2"
      >
        <span className="text-2xs font-bold uppercase tracking-[0.2em]">Scroll</span>
        <div className="w-px h-12 bg-white/40"></div>
      </motion.div>
    </section>
  );
}
