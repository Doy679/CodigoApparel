import { render, screen } from "@testing-library/react";
import Header from "./Header";

jest.mock("next/navigation", () => ({ usePathname: () => "/store" }));
jest.mock("../store/useCartStore", () => ({ useCartCount: () => 0 }));
jest.mock("./SearchOverlay", () => ({ __esModule: true, default: () => null }));

describe("Header", () => {
  it('calls the about page "Our Story"', () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: "Our Story" })).toHaveAttribute("href", "/about");
    expect(screen.queryByRole("link", { name: /manifesto/i })).not.toBeInTheDocument();
  });

  it("names the account link and shows the word", () => {
    render(<Header />);
    const account = screen.getByRole("link", { name: "Account" });
    expect(account).toHaveAttribute("href", "/account");
    expect(account).toHaveTextContent("Account");
  });
});
