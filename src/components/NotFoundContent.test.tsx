import { render, screen } from "@testing-library/react";
import NotFoundContent from "./NotFoundContent";

describe("NotFoundContent", () => {
  it("has exactly one h1", () => {
    render(<NotFoundContent />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("says the page was not found", () => {
    render(<NotFoundContent />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/page not found/i);
  });

  it("links to the store and to the homepage", () => {
    render(<NotFoundContent />);
    const hrefs = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
    expect(hrefs).toContain("/store");
    expect(hrefs).toContain("/");
  });
});
