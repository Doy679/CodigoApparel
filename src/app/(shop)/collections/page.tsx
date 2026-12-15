"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Page } from "@/components/ui/Page";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";

const collections = [
  {
    id: "corduroy",
    title: "The Corduroy Code",
    description:
      "Premium textures for the street. A study in earth tones and high-density stitching.",
    image: "/images/products/C-CBR-03.jpg", // Using existing product image as collection cover
    year: "FW24"
  },
  {
    id: "acid-wash",
    title: "Acid Wash Series",
    description: "A little toxic. Hand-finished textures meets the signature code.",
    image: "/images/products/C-AW-01.jpg",
    year: "SS25"
  }
];

export default function CollectionsPage() {
  return (
    <Page tone="muted">
      <PageHeader
        title="Collections"
        intro="The archive. Every drop tells a story."
        back={{ href: "/", label: "Back to home" }}
      />

      <div className="flex flex-col gap-16 md:gap-24">
        {collections.map((collection, index) => (
          <motion.div
            key={collection.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10px" }}
            transition={{ duration: 0.8 }}
            className={`flex flex-col items-center gap-8 md:gap-12 ${index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"}`}
          >
            <div className="w-full md:w-1/2 lg:w-3/5">
              <Link
                href={`/store?collection=${collection.id}`}
                className="group relative block aspect-[4/5] overflow-hidden"
              >
                <div className="absolute inset-0 z-10 bg-black/20 transition-colors duration-500 group-hover:bg-transparent" />
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  sizes="(min-width: 1024px) 60vw, (min-width: 768px) 50vw, 100vw"
                  className="scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-100"
                />
              </Link>
            </div>

            <div className="flex w-full min-w-0 flex-col items-start gap-6 md:w-1/2 lg:w-2/5">
              <span className="inline-block border border-black px-4 py-2 text-2xs font-black uppercase tracking-widest">
                {collection.year}
              </span>
              <SectionHeading title={collection.title} size="row" underline={false} />
              <p className="max-w-md text-sm leading-relaxed text-neutral-600 md:text-base">
                {collection.description}
              </p>
              <Button href="/store" variant="link">
                Explore Drop
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </Page>
  );
}
