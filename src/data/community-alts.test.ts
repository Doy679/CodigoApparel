import { COMMUNITY_IMAGES } from "./site-content";
import { getCommunityAlt, uniqueImages } from "./community-alts";

describe("community image alt text", () => {
  it("has a written description for every built-in community image", () => {
    for (const src of COMMUNITY_IMAGES) {
      const alt = getCommunityAlt(src, 0);
      expect(alt).not.toMatch(/^Codigo community photo/);
      expect(alt.length).toBeGreaterThan(20);
    }
  });

  it("gives every built-in image a different description", () => {
    const alts = COMMUNITY_IMAGES.map((src) => getCommunityAlt(src, 0));
    expect(new Set(alts).size).toBe(alts.length);
  });

  it("falls back to a numbered description for an uploaded image", () => {
    expect(getCommunityAlt("data:image/png;base64,AAAA", 2)).toBe("Codigo community photo 3");
  });

  it("does not use an em dash", () => {
    for (const src of COMMUNITY_IMAGES) expect(getCommunityAlt(src, 0)).not.toContain("—");
  });
});

describe("uniqueImages", () => {
  it("drops repeated images and keeps the first of each, in order", () => {
    expect(uniqueImages(["a.jpg", "b.jpg", "a.jpg", "c.jpg", "b.jpg"])).toEqual([
      "a.jpg",
      "b.jpg",
      "c.jpg"
    ]);
  });
});
