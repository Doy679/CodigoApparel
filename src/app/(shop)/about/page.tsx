"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Zap, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Page } from "@/components/ui/Page";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading, { TITLE_SECOND_TONE, headingClasses } from "@/components/ui/SectionHeading";

export default function AboutPage() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <Page>
      <PageHeader
        title={
          <>
            The Story <br /> <span className={TITLE_SECOND_TONE}>of the Code</span>
          </>
        }
        back={{ href: "/", label: "Back to home" }}
      />

      <motion.p
        {...fadeIn}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mb-16 max-w-3xl text-xl font-medium italic leading-relaxed text-neutral-600 md:mb-24 md:text-2xl"
      >
        &quot;Codigo Street &amp; Culture isn&apos;t just an apparel line; it’s a lifestyle
        encrypted in the streets.&quot;
      </motion.p>

      {/* Content Grid */}
      <div className="mb-16 grid grid-cols-1 items-center gap-12 md:mb-24 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative aspect-square bg-neutral-100 overflow-hidden shadow-2xl"
        >
          <Image
            src="/images/community/comm-11.jpg"
            alt="Codigo Origin"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
          />
        </motion.div>

        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="space-y-8"
        >
          <motion.div variants={fadeIn} className="space-y-4">
            <h2 className={headingClasses("row")}>Born in the Grit</h2>
            <p className="text-neutral-600 leading-relaxed font-medium">
              Born from the intersection of urban grit and cultural identity, we create garments for
              those who live by their own rules. &apos;Codigo&apos; represents the unwritten code of
              the city—the hustle, the art, and the community that keeps it alive.
            </p>
          </motion.div>

          <motion.div variants={fadeIn} className="space-y-4">
            <h2 className={headingClasses("row")}>Beyond the Print</h2>
            <p className="text-neutral-600 leading-relaxed font-medium">
              We believe in permanence. That&apos;s why every piece of the code is meticulously
              stitched, never just printed. Our embroidery represents the threads that bind the
              community together—strong, steady, and built to last.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* New Craftsmanship Section with comm-12 */}
      <div className="mb-16 grid grid-cols-1 items-center gap-12 md:mb-24 lg:grid-cols-2 lg:gap-16">
        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="space-y-8 lg:order-1 order-2"
        >
          <motion.div variants={fadeIn} className="space-y-4">
            <h2 className={headingClasses("row")}>The Stitched Standard</h2>
            <p className="text-neutral-600 leading-relaxed font-medium">
              Our quality is our signature. From the density of the corduroy to the tension of the
              thread, we obsess over the details that others ignore. Each piece is a testament to
              the culture we represent.
            </p>
          </motion.div>
          <motion.div variants={fadeIn} className="pt-4">
            <div className="flex items-center gap-4 text-2xs font-black uppercase tracking-[0.4em] text-neutral-500">
              <div className="w-12 h-px bg-neutral-200"></div>
              AUTHENTIC_CODE_STITCHED
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative aspect-[4/5] bg-neutral-100 overflow-hidden shadow-2xl lg:order-2 order-1"
        >
          <Image
            src="/images/community/comm-12.jpg"
            alt="Craftsmanship Detail"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
          />
          <div className="absolute top-8 right-8 z-20 bg-black text-white p-4 text-2xs font-black uppercase tracking-widest">
            QUALITY_DET_01
          </div>
        </motion.div>
      </div>

      {/* Values Section */}
      <div className="mb-16 grid grid-cols-1 gap-12 border-y border-neutral-200 py-16 md:mb-24 md:grid-cols-3 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center gap-6"
        >
          <div className="w-16 h-16 bg-black text-white flex items-center justify-center rounded-full">
            <Zap size={24} />
          </div>
          <h3 className={headingClasses("card")}>Self Expression</h3>
          <p className="text-sm font-medium text-neutral-600">
            Our mission is to provide high-quality streetwear that serves as a canvas for your
            unique voice.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-center text-center gap-6"
        >
          <div className="w-16 h-16 bg-black text-white flex items-center justify-center rounded-full">
            <Shield size={24} />
          </div>
          <h3 className={headingClasses("card")}>Uncompromised Quality</h3>
          <p className="text-sm font-medium text-neutral-600">
            Premium corduroy, heavyweight cotton, and high-density stitching in every single piece.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col items-center text-center gap-6"
        >
          <div className="w-16 h-16 bg-black text-white flex items-center justify-center rounded-full">
            <Users size={24} />
          </div>
          <h3 className={headingClasses("card")}>The Collective</h3>
          <p className="text-sm font-medium text-neutral-600">
            We don&apos;t follow trends; we decode them. Join the collective of individuals living
            by the code.
          </p>
        </motion.div>
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col items-center gap-8 bg-neutral-950 px-4 py-16 text-white md:py-24"
      >
        <SectionHeading align="center" title="Ready to Decode?" underline={false} />
        <Button href="/store" tone="light">
          Explore the Collection
        </Button>
      </motion.div>
    </Page>
  );
}
