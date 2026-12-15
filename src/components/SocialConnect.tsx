"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Section";
import SectionHeading, { TITLE_SECOND_TONE } from "@/components/ui/SectionHeading";
import SocialIcon from "@/components/ui/SocialIcon";
import { FACEBOOK_URL } from "@/data/site-links";

export default function SocialConnect() {
  return (
    <Section tone="muted" className="overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Text Content */}
          <div className="flex flex-col items-start gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading
                eyebrow="Join The Collective"
                title={
                  <>
                    DECODE THE <br /> <span className={TITLE_SECOND_TONE}>CULTURE</span>
                  </>
                }
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-sm md:text-base text-neutral-600 max-w-sm font-medium leading-relaxed"
            >
              Stay encoded. Follow our official Facebook page for exclusive drops and community
              highlights.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Button href={FACEBOOK_URL} external data-cursor="CONNECT" className="group">
                <SocialIcon id="facebook" size={14} />
                FOLLOW CODIGO
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Button>
            </motion.div>
          </div>

          {/* QR Code Branded Image: a QR code is no use on the phone you would scan it with */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden md:flex justify-end"
          >
            <Link
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="DECODE"
              className="relative aspect-[3/4] w-full max-w-xs bg-black overflow-hidden shadow-lg group cursor-pointer"
            >
              <Image
                src="/images/community/fb-qr-code.jpg"
                alt="Codigo Facebook QR"
                fill
                sizes="320px"
                className="object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-5">
                <span className="text-2xs font-black text-white uppercase tracking-[0.3em]">
                  Scan to decode
                </span>
              </div>
            </Link>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
