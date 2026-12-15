import { getHeaderMode } from "./headerMode";

const base = { isScrolled: false, isMobileMenuOpen: false };

describe("getHeaderMode", () => {
  it("is transparent only at the top of the homepage", () => {
    expect(getHeaderMode({ ...base, pathname: "/" })).toBe("transparent");
  });

  it("is solid on the homepage once scrolled or when the menu is open", () => {
    expect(getHeaderMode({ ...base, pathname: "/", isScrolled: true })).toBe("solid");
    expect(getHeaderMode({ ...base, pathname: "/", isMobileMenuOpen: true })).toBe("solid");
  });

  it.each(["/store", "/product/1", "/cart", "/checkout", "/about", "/account"])(
    "is solid at the top of %s",
    (pathname) => {
      expect(getHeaderMode({ ...base, pathname })).toBe("solid");
    }
  );
});
