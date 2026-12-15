export interface FooterLink {
  label: string;
  href: string;
  /** false hides the link. Use it for pages that do not exist yet. */
  available: boolean;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/store", available: true },
      { label: "New Arrivals", href: "/store", available: true },
      { label: "Best Sellers", href: "/store", available: true },
      { label: "Collections", href: "/collections", available: true }
    ]
  },
  {
    title: "Customer Support",
    // TODO: these pages do not exist yet (they 404), so the links are hidden.
    // Set available to true as each page is built.
    links: [
      { label: "Contact Us", href: "/contact", available: false },
      { label: "Shipping & Returns", href: "/shipping", available: false },
      { label: "Size Chart", href: "/size-chart", available: false },
      { label: "FAQ", href: "/faq", available: false }
    ]
  }
];

export type SocialId = "facebook" | "instagram" | "tiktok" | "email";

export interface SocialLink {
  id: SocialId;
  label: string;
  href: string;
}

export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61588231542552";

export const SOCIAL_LINKS: SocialLink[] = [
  { id: "facebook", label: "Facebook", href: FACEBOOK_URL },
  // TODO: add the real profile URLs. A link with an empty href is never rendered.
  { id: "instagram", label: "Instagram", href: "" },
  { id: "tiktok", label: "TikTok", href: "" },
  // TODO: use the form mailto:name@yourdomain
  { id: "email", label: "Email", href: "" }
];

/** Footer groups with only the links that lead somewhere. Empty groups are dropped. */
export function getVisibleFooterGroups(groups: FooterLinkGroup[]): FooterLinkGroup[] {
  return groups
    .map((group) => ({ ...group, links: group.links.filter((link) => link.available) }))
    .filter((group) => group.links.length > 0);
}

/** Social links that have a real destination. */
export function getActiveSocialLinks(links: SocialLink[]): SocialLink[] {
  return links.filter((link) => {
    const href = link.href.trim();
    return href !== "" && href !== "#";
  });
}
