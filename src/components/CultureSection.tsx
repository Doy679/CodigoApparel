"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

const SHOWCASE_IMAGE =
  "object-cover relative z-10 hover-desktop:grayscale hover-desktop:hover:grayscale-0 transition-all duration-700";
const SHOWCASE_SIZES = "(min-width: 1024px) 25vw, 50vw";
const SHOWCASE_TAG =
  "absolute z-20 text-2xs font-black uppercase tracking-widest bg-white text-black px-2 py-1";

export default function CultureSection() {
  return (
    <Section tone="black" className="relative overflow-hidden">
      {/* Background decoration - grungy typography */}
      <div className="absolute inset-0 opacity-10 pointer-events-none select-none overflow-hidden">
        <div className="text-[20vw] font-display font-black uppercase italic leading-none absolute -left-10 -top-10 rotate-12">
          CODIGO
        </div>
        <div className="text-[15vw] font-display font-black uppercase italic leading-none absolute -right-10 -bottom-10 -rotate-12">
          STREET
        </div>
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="flex flex-col items-start gap-8">
            <SectionHeading title="THE CODIGO" />

            <div className="space-y-6 text-lg md:text-xl text-neutral-300 font-medium leading-relaxed">
              <p>
                &quot;Codigo Street &amp; Culture isn&apos;t just an apparel line; it’s a lifestyle
                encrypted in the streets. Born from the intersection of urban grit and cultural
                identity, we create garments for those who live by their own rules.&quot;
              </p>
              <p>
                &quot;&apos;Codigo&apos; represents the unwritten code of the city—the hustle, the
                art, and the community that keeps it alive. Our mission is to provide high-quality
                streetwear that serves as a canvas for self-expression. We don&apos;t follow trends;
                we decode them.&quot;
              </p>
            </div>

            <Button variant="link" tone="light" href="/about" className="group">
              OUR STORY
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="group-hover:translate-x-1 transition-transform"
              />
            </Button>
          </div>

          {/* Two pictures, the second one stepped down. */}
          <div className="grid grid-cols-2 items-start gap-4">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative aspect-[3/4]"
            >
              <div className="absolute -inset-1 bg-white/10 blur-2xl z-0"></div>
              <Image
                src="/images/community/comm-8.jpg"
                alt="Culture Showcase 01"
                fill
                sizes={SHOWCASE_SIZES}
                className={SHOWCASE_IMAGE}
              />
              <div className={`${SHOWCASE_TAG} bottom-4 left-4`}>CODE: STREET</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative aspect-[3/4] mt-16 md:mt-24"
            >
              <div className="absolute -inset-1 bg-white/10 blur-2xl z-0"></div>
              <Image
                src="/images/community/comm-9.jpg"
                alt="Culture Showcase 02"
                fill
                sizes={SHOWCASE_SIZES}
                className={SHOWCASE_IMAGE}
              />
              <div className={`${SHOWCASE_TAG} top-4 right-4`}>CODE: CULTURE</div>
            </motion.div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
