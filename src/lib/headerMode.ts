export type HeaderMode = "transparent" | "solid";

interface HeaderModeInput {
  pathname: string;
  isScrolled: boolean;
  isMobileMenuOpen: boolean;
}

/**
 * The header may only be see-through where it sits on the dark homepage hero.
 * Every other page starts on a light background, so it must be solid there.
 */
export function getHeaderMode({
  pathname,
  isScrolled,
  isMobileMenuOpen
}: HeaderModeInput): HeaderMode {
  const isOverHero = pathname === "/";
  return isOverHero && !isScrolled && !isMobileMenuOpen ? "transparent" : "solid";
}
