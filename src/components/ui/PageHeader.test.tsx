import { fireEvent, render, screen } from "@testing-library/react";
import PageHeader from "./PageHeader";

const mockBack = jest.fn();
jest.mock("next/navigation", () => ({ useRouter: () => ({ back: mockBack }) }));

describe("PageHeader", () => {
  beforeEach(() => mockBack.mockClear());

  it("renders the title as the only h1", () => {
    render(<PageHeader title="The Store" />);
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent("The Store");
  });

  it("shows the intro line when given", () => {
    render(<PageHeader title="The Store" intro="Decoding style, one piece at a time." />);
    expect(screen.getByText("Decoding style, one piece at a time.")).toBeInTheDocument();
  });

  it("renders a back link with its destination", () => {
    render(<PageHeader title="The Store" back={{ href: "/", label: "Back to home" }} />);
    expect(screen.getByRole("link", { name: "Back to home" })).toHaveAttribute("href", "/");
  });

  it("renders a back button that goes back in history when there is no destination", () => {
    render(<PageHeader title="Product" back={{ label: "Back" }} />);
    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(mockBack).toHaveBeenCalledTimes(1);
  });

  it("has no back control when none is asked for", () => {
    render(<PageHeader title="The Store" />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders extra controls beside the title", () => {
    render(
      <PageHeader title="The Store">
        <button type="button">Tops</button>
      </PageHeader>
    );
    expect(screen.getByRole("button", { name: "Tops" })).toBeInTheDocument();
  });
});
