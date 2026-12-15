"use client";

import { Camera, X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAdminStore } from "@/store/useAdminStore";
import { getCommunityAlt, uniqueImages } from "@/data/community-alts";
import { Container, Section } from "@/components/ui/Section";
import SectionHeading, {
  EYEBROW,
  headingClasses,
  SECTION_HEADING_GAP
} from "@/components/ui/SectionHeading";

const MAX_PHOTOS = 12;

const STATS = [
  { value: "1.2K+", label: "Customers" },
  { value: "Nationwide", label: "Shipping" }
];

const PHOTO_CARD =
  "group relative block aspect-[3/4] w-[180px] flex-shrink-0 overflow-hidden bg-neutral-100 md:w-[240px]";
const STRIP_GROUP = "flex items-center gap-6 pr-6";
const LIGHTBOX_BUTTON =
  "absolute z-20 inline-flex min-h-11 min-w-11 items-center justify-center text-white transition-colors hover:text-neutral-400";

/** The next or previous photo, wrapping round at either end. */
function stepIndex(current: number | null, direction: 1 | -1, count: number) {
  if (current === null || count === 0) return current;
  return (current + direction + count) % count;
}

export default function SocialProof() {
  const communityImages = useAdminStore((state) => state.communityImages);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  // Each photo once. The moving strip repeats the set further down, for the loop only.
  const photos = useMemo(
    () =>
      uniqueImages(communityImages)
        .slice(0, MAX_PHOTOS)
        .map((src, position) => ({ src, alt: getCommunityAlt(src, position) })),
    [communityImages]
  );
  const selectedPhoto = selectedIndex !== null ? photos[selectedIndex] : null;
  const isOpen = Boolean(selectedPhoto);
  const photoCount = photos.length;

  const openPhoto = (index: number, opener: HTMLButtonElement | null) => {
    openerRef.current = opener;
    setSelectedIndex(index);
  };

  const closePhoto = () => {
    setSelectedIndex(null);
    openerRef.current?.focus();
  };

  const step = (direction: 1 | -1) => {
    setSelectedIndex((current) => stepIndex(current, direction, photoCount));
  };

  // Escape closes the photo, the arrow keys move through the set.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
        openerRef.current?.focus();
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((current) => stepIndex(current, 1, photoCount));
      } else if (event.key === "ArrowLeft") {
        setSelectedIndex((current) => stepIndex(current, -1, photoCount));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, photoCount]);

  const photoOverlay = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center gap-2 bg-black/40 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
    >
      <Camera size={24} />
      <span className="text-2xs font-black uppercase tracking-widest">View Photo</span>
    </span>
  );

  return (
    <Section className="overflow-hidden">
      <Container className={SECTION_HEADING_GAP}>
        {/* Left aligned on every screen size, like the product rows. */}
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <SectionHeading title="COMMUNITY CODE" />
          <p className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-neutral-500">
            <Camera size={18} aria-hidden="true" />
            #CODIGOSTREET
          </p>
        </div>
      </Container>

      {/* A keyboard user who tabs to a photo scrolls this box. Put it back when they leave. */}
      <div
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            event.currentTarget.scrollLeft = 0;
          }
        }}
        className="flex select-none overflow-hidden whitespace-nowrap border-y border-neutral-100 py-8 motion-reduce:overflow-x-auto"
      >
        <div className="community-strip flex items-center">
          <ul aria-label="Community photos" className={STRIP_GROUP}>
            {photos.map((photo, index) => (
              <li key={photo.src} className="flex-shrink-0">
                <button
                  type="button"
                  onClick={(event) => openPhoto(index, event.currentTarget)}
                  aria-label={`View photo: ${photo.alt}`}
                  data-cursor="VIEW FIT"
                  className={`${PHOTO_CARD} focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-black`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 768px) 240px, 180px"
                    unoptimized={photo.src.startsWith("data:")}
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {photoOverlay}
                </button>
              </li>
            ))}
          </ul>

          {/* The same photos again, so the strip can loop without a gap. For sighted mouse users
              only: screen readers and the keyboard skip it, and it is not shown when the strip
              stands still (reduced motion). */}
          <div
            aria-hidden="true"
            data-testid="community-loop-clone"
            className={`${STRIP_GROUP} motion-reduce:hidden`}
          >
            {photos.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                tabIndex={-1}
                onClick={(event) => openPhoto(index, event.currentTarget)}
                data-cursor="VIEW FIT"
                className={PHOTO_CARD}
              >
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 240px, 180px"
                  unoptimized={photo.src.startsWith("data:")}
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {photoOverlay}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox / Zoom Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Community photo"
            className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-12"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closePhoto}
              className="absolute inset-0 bg-black/95 backdrop-blur-sm cursor-zoom-out"
            />

            <div className="relative w-full max-w-5xl h-full flex items-center justify-center z-10">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className={`${LIGHTBOX_BUTTON} left-0 p-2 md:-left-20 md:p-4`}
              >
                <ChevronLeft size={48} strokeWidth={1} aria-hidden="true" />
              </button>

              <motion.div
                key={selectedPhoto.src}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative w-full h-[75vh] md:h-[90vh] overflow-hidden"
              >
                <Image
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  fill
                  sizes="100vw"
                  unoptimized={selectedPhoto.src.startsWith("data:")}
                  className="object-contain"
                  loading="eager"
                />
              </motion.div>

              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className={`${LIGHTBOX_BUTTON} right-0 p-2 md:-right-20 md:p-4`}
              >
                <ChevronRight size={48} strokeWidth={1} aria-hidden="true" />
              </button>

              <button
                type="button"
                autoFocus
                onClick={closePhoto}
                aria-label="Close photo"
                className={`${LIGHTBOX_BUTTON} right-0 top-0 p-3 md:-right-10 md:-top-10`}
              >
                <X size={32} strokeWidth={1} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </AnimatePresence>

      <Container className="mt-10 md:mt-16">
        <ul
          aria-label="Codigo in numbers"
          className="flex flex-col items-center justify-center gap-y-8 border-t border-neutral-100 pt-12 sm:flex-row sm:gap-x-12 md:gap-x-16"
        >
          {STATS.map((stat, index) => (
            <li
              key={stat.label}
              className={`flex flex-col items-center gap-3 text-center ${
                index > 0 ? "sm:border-l sm:border-neutral-200 sm:pl-12 md:pl-16" : ""
              }`}
            >
              <span className={headingClasses("row")}>{stat.value}</span>
              <span className={EYEBROW}>{stat.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
