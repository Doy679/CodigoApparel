import {
  FOOTER_LINK_GROUPS,
  SOCIAL_LINKS,
  getActiveSocialLinks,
  getVisibleFooterGroups
} from "./site-links";

describe("getVisibleFooterGroups", () => {
  const groups = [
    {
      title: "Shop",
      links: [
        { label: "All Products", href: "/store", available: true },
        { label: "Coming Soon", href: "/soon", available: false },
        { label: "Collections", href: "/collections", available: true }
      ]
    },
    {
      title: "Customer Support",
      links: [{ label: "FAQ", href: "/faq", available: false }]
    }
  ];

  it("drops links that are not available yet and keeps the order of the rest", () => {
    const [shop] = getVisibleFooterGroups(groups);
    expect(shop.links.map((link) => link.label)).toEqual(["All Products", "Collections"]);
  });

  it("drops a group once all of its links are unavailable", () => {
    expect(getVisibleFooterGroups(groups).map((group) => group.title)).toEqual(["Shop"]);
  });

  it("returns nothing for no groups", () => {
    expect(getVisibleFooterGroups([])).toEqual([]);
  });
});

describe("getActiveSocialLinks", () => {
  it("drops links with an empty, blank or placeholder URL", () => {
    const links = [
      { id: "facebook" as const, label: "Facebook", href: "https://facebook.com/codigo" },
      { id: "instagram" as const, label: "Instagram", href: "" },
      { id: "tiktok" as const, label: "TikTok", href: "   " },
      { id: "email" as const, label: "Email", href: "#" }
    ];
    expect(getActiveSocialLinks(links).map((link) => link.id)).toEqual(["facebook"]);
  });
});

describe("site link config", () => {
  const deadPaths = ["/contact", "/shipping", "/size-chart", "/faq"];

  it("does not show footer links to pages that do not exist yet", () => {
    const hrefs = getVisibleFooterGroups(FOOTER_LINK_GROUPS).flatMap((group) =>
      group.links.map((link) => link.href)
    );
    for (const path of deadPaths) expect(hrefs).not.toContain(path);
    expect(hrefs).toContain("/store");
  });

  it("only has real URLs among the active social links", () => {
    for (const link of getActiveSocialLinks(SOCIAL_LINKS)) {
      expect(link.href).toMatch(/^(https:\/\/|mailto:)/);
    }
  });
});
