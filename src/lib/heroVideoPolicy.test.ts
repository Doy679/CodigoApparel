import { getHeroVideoPolicy } from "./heroVideoPolicy";

const base = { prefersReducedMotion: false, saveData: false };

describe("getHeroVideoPolicy", () => {
  it("autoplays by default", () => {
    expect(getHeroVideoPolicy(base)).toBe("autoplay");
  });

  it("shows the poster only when the visitor prefers reduced motion", () => {
    expect(getHeroVideoPolicy({ ...base, prefersReducedMotion: true })).toBe("poster-only");
  });

  it("lets reduced motion win over data saver", () => {
    expect(getHeroVideoPolicy({ prefersReducedMotion: true, saveData: true })).toBe("poster-only");
  });

  it("waits for a tap when data saver is on", () => {
    expect(getHeroVideoPolicy({ ...base, saveData: true })).toBe("tap-to-play");
  });

  it.each(["slow-2g", "2g"])("waits for a tap on a %s connection", (effectiveType) => {
    expect(getHeroVideoPolicy({ ...base, effectiveType })).toBe("tap-to-play");
  });

  it.each(["3g", "4g", undefined])("autoplays on a %s connection", (effectiveType) => {
    expect(getHeroVideoPolicy({ ...base, effectiveType })).toBe("autoplay");
  });
});
