import type { ReactNode } from "react";

export type SectionHeadingSize = "section" | "row" | "card";

const SIZES: Record<SectionHeadingSize, string> = {
  /** Feature sections and page titles. */
  section: "text-4xl md:text-6xl",
  /** Product rows and sub-sections. */
  row: "text-3xl md:text-5xl",
  /** Titles inside a card or a list row. */
  card: "text-xl md:text-2xl"
};

/** The display heading look at one of the shared sizes, for a heading that is not a SectionHeading. */
export function headingClasses(size: SectionHeadingSize = "section") {
  return `font-display font-black uppercase italic leading-none tracking-tighter wrap-anywhere ${SIZES[size]}`;
}

/** Space between a section's heading row and its content. */
export const SECTION_HEADING_GAP = "mb-10 md:mb-16";

/** The small uppercase label above a title. 11px, the smallest text on the site. */
export const EYEBROW = "text-2xs font-black uppercase tracking-[0.4em] text-neutral-500";

/** The grey word in a two-tone title. Readable on both black and white. */
export const TITLE_SECOND_TONE = "text-neutral-500";

interface SectionHeadingProps {
  title: ReactNode;
  eyebrow?: string;
  size?: SectionHeadingSize;
  align?: "left" | "center";
  as?: "h1" | "h2";
  underline?: boolean;
  className?: string;
}

export default function SectionHeading({
  title,
  eyebrow,
  size = "section",
  align = "left",
  as: Heading = "h2",
  underline = true,
  className = ""
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-4 ${alignment} ${className}`.trim()}>
      {eyebrow && (
        <p data-testid="section-eyebrow" className={EYEBROW}>
          {eyebrow}
        </p>
      )}
      <Heading className={headingClasses(size)}>{title}</Heading>
      {underline && (
        <span data-testid="section-underline" aria-hidden="true" className="h-1 w-16 bg-current" />
      )}
    </div>
  );
}
