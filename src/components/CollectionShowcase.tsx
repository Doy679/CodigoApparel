"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CULTURE_SHOWCASES } from "@/data/site-content";
import { Button } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Section";
import SectionHeading, {
  SECTION_HEADING_GAP,
  TITLE_SECOND_TONE
} from "@/components/ui/SectionHeading";

/** How long one picture takes to fade in over the other, in seconds. */
const SWAP_SECONDS = 1.2;

export default function CollectionShowcase() {
  const [flipIndex, setFlipIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setFlipIndex((prev) => (prev === 0 ? 1 : 0));
    }, 4000); // Flip every 4 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <Section tone="ink" className="overflow-hidden">
      <Container>
        {/* This section is centred on every screen size, and its cards step down on desktop. */}
        <SectionHeading
          align="center"
          eyebrow="Curated Selection"
          title={
            <>
              THE CULTURE <br /> <span className={TITLE_SECOND_TONE}>COLLECTIVE</span>
            </>
          }
          className={SECTION_HEADING_GAP}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 lg:gap-12">
          {CULTURE_SHOWCASES.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              // Reveal once and stay. Without this the cards hid themselves again every time
              // they left the screen and faded back in on the way back.
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`flex flex-col gap-6 ${
                index === 1 ? "md:mt-12" : index === 2 ? "md:mt-24" : ""
              }`}
            >
              <div className="group relative aspect-[3/4] overflow-hidden bg-neutral-900 border border-white/5 shadow-2xl cursor-pointer">
                {/* Every picture of the card stays on the page. The one being shown fades in on
                    top of the other, which only goes away once it is fully covered, so the card
                    never drops to an empty black box between pictures. */}
                {item.images.map((src, imageIndex) => {
                  const isShowing = imageIndex === (item.images.length > 1 ? flipIndex : 0);
                  return (
                    <motion.div
                      key={src}
                      aria-hidden={!isShowing}
                      initial={false}
                      animate={{ opacity: isShowing ? 1 : 0, scale: isShowing ? 1 : 1.1 }}
                      transition={
                        isShowing
                          ? { duration: SWAP_SECONDS, ease: "easeInOut" }
                          : { duration: 0, delay: SWAP_SECONDS }
                      }
                      className={`absolute inset-0 ${isShowing ? "z-[1]" : "z-0"}`}
                    >
                      <Image
                        src={src}
                        alt={isShowing ? item.title : ""}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover hover-desktop:grayscale hover-desktop:group-hover:grayscale-0 transition-all duration-1000"
                      />
                    </motion.div>
                  );
                })}
                <div className="absolute inset-0 z-[2] bg-black/20 opacity-0 hover-desktop:group-hover:opacity-100 transition-opacity pointer-events-none"></div>
              </div>

              <div className="space-y-2">
                <span className="text-2xs font-black uppercase tracking-widest text-neutral-500">
                  {item.label}
                </span>
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-display font-black uppercase italic tracking-tighter">
                    {item.title}
                  </h3>
                  <div className="w-6 h-px bg-white/10 group-hover:w-12 transition-all"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 md:mt-16 flex justify-center">
          <Button href="/store" tone="light">
            EXPLORE THE VAULT
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </Section>
  );
}
