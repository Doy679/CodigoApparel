import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type SectionTone = "white" | "muted" | "black" | "ink";

const TONES: Record<SectionTone, string> = {
  white: "bg-white text-black",
  muted: "bg-neutral-50 text-black",
  black: "bg-black text-white",
  ink: "bg-neutral-950 text-white"
};

/** The one vertical rhythm for page sections. */
export const SECTION_SPACING = "py-16 md:py-24";

/** The one content width and side padding. */
export const CONTAINER = "container mx-auto px-4 md:px-8";

interface SectionProps extends Omit<ComponentPropsWithoutRef<"section">, "children"> {
  tone?: SectionTone;
  children: ReactNode;
}

export function Section({ tone = "white", className = "", children, ...rest }: SectionProps) {
  return (
    <section className={`${SECTION_SPACING} ${TONES[tone]} ${className}`.trim()} {...rest}>
      {children}
    </section>
  );
}

interface ContainerProps extends Omit<ComponentPropsWithoutRef<"div">, "children"> {
  children: ReactNode;
}

export function Container({ className = "", children, ...rest }: ContainerProps) {
  return (
    <div className={`${CONTAINER} ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}
