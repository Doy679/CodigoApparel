import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "link";
/** dark: a black button for light backgrounds. light: a white button for dark backgrounds. */
export type ButtonTone = "dark" | "light";

const BASE =
  "inline-flex items-center justify-center gap-2 font-black uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50";

const BOX = "min-h-12 border px-8 py-3 text-xs tracking-[0.2em]";

const SHAPES: Record<ButtonVariant, string> = {
  primary: BOX,
  secondary: BOX,
  link: "min-h-11 text-sm tracking-widest underline decoration-2 underline-offset-8"
};

const COLORS: Record<ButtonVariant, Record<ButtonTone, string>> = {
  primary: {
    dark: "border-black bg-black text-white hover:bg-neutral-800 focus-visible:outline-black",
    light: "border-white bg-white text-black hover:bg-neutral-200 focus-visible:outline-white"
  },
  secondary: {
    dark: "border-black text-black hover:bg-black hover:text-white focus-visible:outline-black",
    light: "border-white text-white hover:bg-white hover:text-black focus-visible:outline-white"
  },
  link: {
    dark: "text-black hover:text-neutral-500 focus-visible:outline-black",
    light: "text-white hover:text-neutral-400 focus-visible:outline-white"
  }
};

interface StyleProps {
  variant?: ButtonVariant;
  tone?: ButtonTone;
  className?: string;
}

/** The shared button look, for the rare element that cannot be a Button. */
export function buttonClasses({ variant = "primary", tone = "dark", className = "" }: StyleProps) {
  return `${BASE} ${SHAPES[variant]} ${COLORS[variant][tone]} ${className}`.trim();
}

type LinkButtonProps = StyleProps & {
  href: string;
  /** Opens in a new tab. Use for links that leave the site. */
  external?: boolean;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;

type NativeButtonProps = StyleProps & {
  href?: undefined;
  external?: undefined;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

/**
 * The one button for the site. Primary is solid, secondary is an outline, link is an underlined
 * text link. With an href it renders a real link, otherwise a real button.
 */
export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant, tone, className, href, external, children, ...anchorProps } = props;
    const classes = buttonClasses({ variant, tone, className });

    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...anchorProps}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const {
    variant,
    tone,
    className,
    children,
    type = "button",
    href,
    external,
    ...buttonProps
  } = props;
  void href;
  void external;

  return (
    <button type={type} className={buttonClasses({ variant, tone, className })} {...buttonProps}>
      {children}
    </button>
  );
}
