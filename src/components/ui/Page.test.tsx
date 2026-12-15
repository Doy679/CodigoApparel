import { render, screen } from "@testing-library/react";
import { Page } from "./Page";

describe("Page", () => {
  it("renders its content", () => {
    render(
      <Page>
        <p>Inside</p>
      </Page>
    );
    expect(screen.getByText("Inside")).toBeInTheDocument();
  });

  // A block that slides in from the right starts past the edge of the screen. Without this the
  // whole page could be scrolled sideways until the block had slid into place.
  it("clips anything that sticks out past the sides of the screen", () => {
    const { container } = render(
      <Page>
        <p>Inside</p>
      </Page>
    );
    expect(container.firstElementChild).toHaveClass("overflow-x-clip");
  });

  it("clips on a flush page too", () => {
    const { container } = render(
      <Page flush>
        <p>Inside</p>
      </Page>
    );
    expect(container.firstElementChild).toHaveClass("overflow-x-clip");
  });
});
