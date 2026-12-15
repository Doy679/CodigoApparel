"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Page } from "@/components/ui/Page";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";

export default function LookbookPage() {
  const editorials = [
    {
      id: 1,
      title: "The Concrete Code",
      subtitle: "Fall/Winter 2026",
      image: "/landing-page-bg.jpg",
      description:
        "Exploring the raw textures of the city. A collection built for the grind, featuring heavy corduroy and acid-washed essentials.",
      link: "/collections"
    },
    {
      id: 2,
      title: "Neon Nights",
      subtitle: "Spring Capsule",
      image: "/images/products/C-CB-01.jpg",
      description:
        "When the sun goes down, the streets come alive. High-contrast stitching and reflective details for the nocturnal wanderer.",
      link: "/collections"
    }
  ];

  return (
    <Page>
      <PageHeader
        title={
          <>
            Editorial <br />
            {/* Outlined second line: the same treatment as the homepage marquee. */}
            <span className="text-transparent" style={{ WebkitTextStroke: "2px black" }}>
              Lookbook
            </span>
          </>
        }
        intro="Visual narratives. The stories behind the stitches."
        back={{ href: "/", label: "Back to home" }}
      />

      <div className="flex flex-col gap-16 md:gap-24">
        {editorials.map((editorial, index) => (
          <motion.div
            key={editorial.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className={`flex flex-col items-center gap-8 md:gap-12 ${index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"}`}
          >
            <div className="w-full md:w-1/2 lg:w-3/5">
              <div className="group relative aspect-[4/3] overflow-hidden bg-neutral-100 md:aspect-[16/9]">
                <Image
                  src={editorial.image}
                  alt={editorial.title}
                  fill
                  sizes="(min-width: 1024px) 60vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
            </div>

            <div className="flex w-full min-w-0 flex-col items-start gap-6 md:w-1/2 lg:w-2/5">
              <SectionHeading
                eyebrow={editorial.subtitle}
                title={editorial.title}
                size="row"
                underline={false}
              />
              <p className="max-w-md text-sm leading-relaxed text-neutral-600 md:text-base">
                {editorial.description}
              </p>
              <Button href={editorial.link} variant="link">
                Explore Collection
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </Page>
  );
}
