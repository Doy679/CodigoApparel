import type { ReactNode } from "react";
import BackLink from "./BackLink";
import SectionHeading, { SECTION_HEADING_GAP, type SectionHeadingSize } from "./SectionHeading";

/** The short uppercase line under a page title. */
export const PAGE_INTRO = "text-xs font-bold uppercase tracking-[0.3em] text-neutral-500";

interface PageHeaderProps {
  title: ReactNode;
  intro?: ReactNode;
  back?: { href?: string; label: string };
  size?: SectionHeadingSize;
  /** Controls shown beside the title, such as filters. */
  children?: ReactNode;
}

/** The title block at the top of every inner page: back link, h1, intro line. */
export default function PageHeader({
  title,
  intro,
  back,
  size = "section",
  children
}: PageHeaderProps) {
  return (
    <div className={SECTION_HEADING_GAP}>
      {back && <BackLink href={back.href} label={back.label} className="mb-6 md:mb-8" />}
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
        <div className="flex min-w-0 flex-col gap-4">
          <SectionHeading as="h1" title={title} size={size} />
          {intro && <p className={PAGE_INTRO}>{intro}</p>}
        </div>
        {children}
      </div>
    </div>
  );
}
