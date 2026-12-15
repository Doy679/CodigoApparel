import { render, screen } from "@testing-library/react";
import EmptyState from "./EmptyState";

describe("EmptyState", () => {
  it("shows the title and the message", () => {
    render(<EmptyState title="Your cart is empty" message="Pieces you add will show up here." />);
    expect(screen.getByText("Your cart is empty")).toBeInTheDocument();
    expect(screen.getByText("Pieces you add will show up here.")).toBeInTheDocument();
  });

  it("offers a way forward when an action is given", () => {
    render(
      <EmptyState
        title="Your cart is empty"
        action={{ href: "/store", label: "Go to the store" }}
      />
    );
    expect(screen.getByRole("link", { name: "Go to the store" })).toHaveAttribute("href", "/store");
  });

  it("has no link without an action", () => {
    render(<EmptyState title="No products in this category" />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
