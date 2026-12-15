import { render, screen } from "@testing-library/react";
import SectionHeading from "./SectionHeading";

describe("SectionHeading", () => {
  it("renders the title as an h2 by default", () => {
    render(<SectionHeading title="New Drops" />);
    expect(screen.getByRole("heading", { level: 2, name: "New Drops" })).toBeInTheDocument();
  });

  it("renders an h1 when asked, for page titles", () => {
    render(<SectionHeading as="h1" title="The Store" />);
    expect(screen.getByRole("heading", { level: 1, name: "The Store" })).toBeInTheDocument();
  });

  it("uses the display font and the section size by default", () => {
    render(<SectionHeading title="Community Code" />);
    expect(screen.getByRole("heading")).toHaveClass("font-display", "text-4xl", "md:text-6xl");
  });

  it("uses the smaller row size for product rows", () => {
    render(<SectionHeading size="row" title="New Drops" />);
    expect(screen.getByRole("heading")).toHaveClass("text-3xl", "md:text-5xl");
  });

  it("shows the eyebrow only when one is given", () => {
    const { rerender } = render(<SectionHeading title="Decode" />);
    expect(screen.queryByTestId("section-eyebrow")).not.toBeInTheDocument();

    rerender(<SectionHeading title="Decode" eyebrow="Join The Collective" />);
    expect(screen.getByTestId("section-eyebrow")).toHaveTextContent("Join The Collective");
    expect(screen.getByTestId("section-eyebrow")).toHaveClass("text-2xs");
  });

  it("shows the underline bar by default and hides it on request", () => {
    const { rerender } = render(<SectionHeading title="Bar" />);
    expect(screen.getByTestId("section-underline")).toBeInTheDocument();

    rerender(<SectionHeading title="Bar" underline={false} />);
    expect(screen.queryByTestId("section-underline")).not.toBeInTheDocument();
  });

  it("is left aligned by default and centred on request", () => {
    const { rerender, container } = render(<SectionHeading title="Left" />);
    expect(container.firstChild).toHaveClass("items-start", "text-left");

    rerender(<SectionHeading title="Centre" align="center" />);
    expect(container.firstChild).toHaveClass("items-center", "text-center");
  });
});
