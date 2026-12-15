import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import SocialProof from "./SocialProof";

const images = [
  "/images/community/comm-1.jpg",
  "/images/community/comm-2.jpg",
  "/images/community/comm-1.jpg",
  "data:image/png;base64,AAAA"
];

jest.mock("../store/useAdminStore", () => ({
  useAdminStore: (selector: (state: { communityImages: string[] }) => unknown) =>
    selector({ communityImages: images })
}));

describe("SocialProof", () => {
  it("shows each community photo once, as a named button", () => {
    render(<SocialProof />);
    const photos = screen.getAllByRole("button", { name: /^View photo:/ });
    expect(photos).toHaveLength(3);
    const names = photos.map((photo) => photo.getAttribute("aria-label"));
    expect(new Set(names).size).toBe(3);
  });

  it("gives an uploaded photo a numbered description", () => {
    render(<SocialProof />);
    expect(
      screen.getByRole("button", { name: "View photo: Codigo community photo 3" })
    ).toBeInTheDocument();
  });

  it("hides the second copy that makes the loop from screen readers and the keyboard", () => {
    const { container } = render(<SocialProof />);
    const clone = container.querySelector('[data-testid="community-loop-clone"]');
    expect(clone).not.toBeNull();
    expect(clone).toHaveAttribute("aria-hidden", "true");
    const cloneButtons = (clone as HTMLElement).querySelectorAll("button");
    expect(cloneButtons.length).toBe(3);
    for (const button of cloneButtons) expect(button).toHaveAttribute("tabindex", "-1");
    for (const img of (clone as HTMLElement).querySelectorAll("img")) {
      expect(img).toHaveAttribute("alt", "");
    }
  });

  it("says Nationwide Shipping, not Worldwide", () => {
    render(<SocialProof />);
    const stats = screen.getByRole("list", { name: /codigo in numbers/i });
    expect(within(stats).getByText(/nationwide/i)).toBeInTheDocument();
    expect(screen.queryByText(/worldwide/i)).not.toBeInTheDocument();
    expect(within(stats).getByText("1.2K+")).toBeInTheDocument();
  });

  it("opens a photo in a named dialog with named controls and moves focus into it", () => {
    render(<SocialProof />);
    const [first] = screen.getAllByRole("button", { name: /^View photo:/ });
    fireEvent.click(first);

    const dialog = screen.getByRole("dialog", { name: "Community photo" });
    expect(within(dialog).getByRole("img")).toHaveAttribute(
      "alt",
      expect.stringMatching(/rooftop at night/)
    );
    expect(within(dialog).getByRole("button", { name: "Previous photo" })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Next photo" })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Close photo" })).toHaveFocus();
  });

  it("steps through the photos with the arrow keys", () => {
    render(<SocialProof />);
    fireEvent.click(screen.getAllByRole("button", { name: /^View photo:/ })[0]);
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(within(screen.getByRole("dialog")).getByRole("img")).toHaveAttribute(
      "alt",
      expect.stringMatching(/mountain ridge/)
    );
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(within(screen.getByRole("dialog")).getByRole("img")).toHaveAttribute(
      "alt",
      "Codigo community photo 3"
    );
  });

  it("closes with Escape and puts focus back on the photo that opened it", async () => {
    render(<SocialProof />);
    const [first] = screen.getAllByRole("button", { name: /^View photo:/ });
    fireEvent.click(first);
    fireEvent.keyDown(window, { key: "Escape" });

    expect(first).toHaveFocus();
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
});
