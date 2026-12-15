"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FooterLinkGroup as FooterLinkGroupData } from "@/data/site-links";

const GROUP_TITLE = "text-2xs font-black uppercase tracking-[0.3em] text-neutral-500";

/** One style for every footer link, in every group. */
const FOOTER_LINK =
  "inline-flex min-h-11 items-center text-sm font-medium text-neutral-600 transition-colors hover:text-black";

/** A footer link group. On phones it opens and closes; from tablet up it is always open. */
export default function FooterLinkGroup({ title, links }: FooterLinkGroupData) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="border-b border-neutral-200 md:border-0">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className={`flex min-h-11 w-full items-center justify-between py-4 md:hidden ${GROUP_TITLE}`}
      >
        {title}
        <ChevronDown
          size={16}
          aria-hidden="true"
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <p aria-hidden="true" className={`hidden md:block ${GROUP_TITLE}`}>
        {title}
      </p>
      <nav
        id={panelId}
        aria-label={title}
        className={`${isOpen ? "flex" : "hidden"} flex-col pb-4 md:flex md:pb-0 md:pt-3`}
      >
        {links.map((link) => (
          <Link key={link.label} href={link.href} className={FOOTER_LINK}>
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
