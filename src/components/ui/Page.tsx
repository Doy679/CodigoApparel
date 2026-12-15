import type { ReactNode } from "react";
import { CONTAINER } from "./Section";

/** Space under the fixed header and above the footer. The same on every inner page. */
export const PAGE_SPACING = "pt-24 pb-16 md:pt-32 md:pb-24";

/** For a page that ends with a full-width section, which brings its own bottom space. */
const PAGE_SPACING_FLUSH = "pt-24 md:pt-32";

/** The one narrow column, for sign-in style forms. */
const NARROW = "mx-auto w-full max-w-md px-4";

/**
 * Cut off anything that sticks out past the left or right edge of the screen, such as a block
 * that slides in from the side and starts off screen. Without it the page can be scrolled
 * sideways until that block has slid into place. "clip" rather than "hidden" so sticky elements
 * inside the page keep working.
 */
const CLIP_SIDES = "overflow-x-clip";

export type PageTone = "white" | "muted";

const TONES: Record<PageTone, string> = {
  white: "bg-white text-black",
  muted: "bg-neutral-50 text-black"
};

interface PageProps {
  width?: "wide" | "narrow";
  tone?: PageTone;
  /** No bottom padding. Use when a full-width Section follows the page content. */
  flush?: boolean;
  children: ReactNode;
}

/** The shell for every inner page: background, space under the header, content width. */
export function Page({ width = "wide", tone = "white", flush = false, children }: PageProps) {
  const spacing = flush ? PAGE_SPACING_FLUSH : `min-h-screen ${PAGE_SPACING}`;

  return (
    <div className={`${TONES[tone]} ${spacing} ${CLIP_SIDES}`}>
      <div className={width === "narrow" ? NARROW : CONTAINER}>{children}</div>
    </div>
  );
}

/** What a page shows while its data loads. */
export function PageLoading() {
  return (
    <Page>
      <p role="status" className="text-xs font-bold uppercase tracking-[0.3em] text-neutral-500">
        Loading
      </p>
    </Page>
  );
}
