import { fireEvent, render, screen, within } from "@testing-library/react";
import Footer from "./Footer";

describe("Footer", () => {
  it("has no links to pages that do not exist yet", () => {
    render(<Footer />);
    const hrefs = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
    for (const dead of ["/contact", "/shipping", "/size-chart", "/faq"]) {
      expect(hrefs).not.toContain(dead);
    }
  });

  it("has no placeholder links", () => {
    render(<Footer />);
    for (const link of screen.getAllByRole("link")) {
      const href = link.getAttribute("href");
      expect(href).toBeTruthy();
      expect(href).not.toBe("#");
    }
  });

  it("does not show a group heading when all of its links are hidden", () => {
    render(<Footer />);
    expect(screen.queryByText("Customer Support")).not.toBeInTheDocument();
  });

  it("hides the newsletter form until it is wired up", () => {
    render(<Footer />);
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.queryByText(/join now/i)).not.toBeInTheDocument();
  });

  it("shows Cash on Delivery as the only payment method", () => {
    render(<Footer />);
    expect(screen.getByText("Cash on Delivery")).toBeInTheDocument();
    for (const removed of ["Visa", "Mastercard", "Amex", "Apple Pay", "GCash", "Maya"]) {
      expect(screen.queryByText(removed)).not.toBeInTheDocument();
    }
  });

  it("gives every social link an accessible name and opens it in a new tab", () => {
    render(<Footer />);
    const facebook = screen.getByRole("link", { name: "Codigo on Facebook" });
    expect(facebook).toHaveAttribute("target", "_blank");
    expect(facebook).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("lets phone users open and close a link group", () => {
    render(<Footer />);
    const toggle = screen.getByRole("button", { name: "Shop" });
    const panel = document.getElementById(toggle.getAttribute("aria-controls") as string);
    expect(panel).not.toBeNull();
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(panel).toHaveClass("hidden");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(panel).not.toHaveClass("hidden");
    expect(
      within(panel as HTMLElement).getByRole("link", { name: "All Products" })
    ).toHaveAttribute("href", "/store");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("uses one link style for every group", () => {
    render(<Footer />);
    const toggle = screen.getByRole("button", { name: "Shop" });
    const panel = document.getElementById(toggle.getAttribute("aria-controls") as string);
    const classNames = within(panel as HTMLElement)
      .getAllByRole("link")
      .map((link) => link.className);
    expect(new Set(classNames).size).toBe(1);
    expect(classNames[0]).toContain("text-sm");
  });
});
