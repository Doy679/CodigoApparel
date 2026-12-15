"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

const CLASSES =
  "inline-flex min-h-11 items-center gap-2 text-xs font-black uppercase tracking-widest transition-colors hover:text-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";

export interface BackLinkProps {
  /** Where the link goes. Leave out to go back one step in the browser history. */
  href?: string;
  label: string;
  className?: string;
}

/** The one "back" control above a page title. */
export default function BackLink({ href, label, className = "" }: BackLinkProps) {
  const router = useRouter();
  const classes = `${CLASSES} ${className}`.trim();
  const content = (
    <>
      <ArrowLeft size={14} aria-hidden="true" />
      {label}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={() => router.back()} className={classes}>
      {content}
    </button>
  );
}
