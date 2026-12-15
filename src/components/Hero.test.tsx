import { render, screen } from "@testing-library/react";
import Hero from "./Hero";

jest.mock("./HeroMedia", () => ({
  __esModule: true,
  default: () => <div data-testid="hero-media" />
}));

describe("Hero", () => {
  it("has exactly one h1", () => {
    render(<Hero />);
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(/street\s*&\s*culture/i);
  });

  it("hides the decorative outline copy of the title from screen readers", () => {
    const { container } = render(<Hero />);
    const copies = [...container.querySelectorAll("*")].filter(
      (el) =>
        el.children.length <= 1 && /^Street\s*&\s*Culture$/i.test(el.textContent?.trim() ?? "")
    );
    const decorative = copies.filter((el) => el.tagName !== "H1");
    expect(decorative.length).toBeGreaterThan(0);
    for (const el of decorative) expect(el).toHaveAttribute("aria-hidden", "true");
  });
});
