import { fireEvent, render, screen } from "@testing-library/react";
import { Button } from "./Button";

describe("Button", () => {
  it("renders a real link when given an href", () => {
    render(<Button href="/store">Shop the drop</Button>);
    const link = screen.getByRole("link", { name: "Shop the drop" });
    expect(link).toHaveAttribute("href", "/store");
  });

  it("renders a button of type button when there is no href", () => {
    render(<Button>Join now</Button>);
    expect(screen.getByRole("button", { name: "Join now" })).toHaveAttribute("type", "button");
  });

  it("lets a form submit button keep its type", () => {
    render(<Button type="submit">Place order</Button>);
    expect(screen.getByRole("button", { name: "Place order" })).toHaveAttribute("type", "submit");
  });

  it("is solid black on light backgrounds by default", () => {
    render(<Button>Primary</Button>);
    const button = screen.getByRole("button", { name: "Primary" });
    expect(button).toHaveClass("bg-black", "text-white", "min-h-12");
  });

  it("is solid white on dark backgrounds with the light tone", () => {
    render(<Button tone="light">Primary</Button>);
    expect(screen.getByRole("button", { name: "Primary" })).toHaveClass("bg-white", "text-black");
  });

  it("is an outline for the secondary variant", () => {
    render(
      <Button variant="secondary" tone="light">
        Secondary
      </Button>
    );
    const button = screen.getByRole("button", { name: "Secondary" });
    expect(button).toHaveClass("border-white", "text-white", "min-h-12");
    expect(button).not.toHaveClass("bg-white");
  });

  it("is an underlined text link for the link variant, still 44px tall", () => {
    render(
      <Button variant="link" href="/about">
        Our story
      </Button>
    );
    const link = screen.getByRole("link", { name: "Our story" });
    expect(link).toHaveClass("text-sm", "min-h-11");
    expect(link).not.toHaveClass("bg-black");
  });

  it("passes clicks and extra classes through", () => {
    const onClick = jest.fn();
    render(
      <Button onClick={onClick} className="w-full">
        Add
      </Button>
    );
    const button = screen.getByRole("button", { name: "Add" });
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(button).toHaveClass("w-full");
  });

  it("opens external links in a new tab safely", () => {
    render(
      <Button href="https://example.com" external>
        Follow
      </Button>
    );
    const link = screen.getByRole("link", { name: "Follow" });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
