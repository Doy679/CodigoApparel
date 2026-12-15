import { render, screen, within } from "@testing-library/react";
import AccountView, { type AccountOrder } from "./AccountView";

// The back link above the title uses the router.
jest.mock("next/navigation", () => ({ useRouter: () => ({ back: jest.fn() }) }));

const signOutAction = async () => {};

const order: AccountOrder = {
  id: "clx0000000000abcd1234",
  status: "pending",
  total: 1598,
  createdAt: new Date("2026-11-02T08:00:00Z"),
  items: [
    { id: "i1", name: "C • Corduroy Black 01", size: "M", quantity: 2, price: 799 },
    { id: "i2", name: "C • BLACK ACID WASH 01", size: null, quantity: 1, price: 799 }
  ]
};

const base = {
  name: "Juan Dela Cruz",
  email: "juan@example.com",
  credits: 80,
  isAdmin: false,
  orders: [] as AccountOrder[],
  signOutAction
};

describe("AccountView", () => {
  it("has one h1 and greets the shopper by name", () => {
    render(<AccountView {...base} />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText(/welcome back, juan dela cruz/i)).toBeInTheDocument();
  });

  it("shows the profile details and the credits", () => {
    render(<AccountView {...base} />);
    expect(screen.getByText("juan@example.com")).toBeInTheDocument();
    expect(screen.getByText("₱80")).toBeInTheDocument();
  });

  it("shows an empty state with a link to the store when there are no orders", () => {
    render(<AccountView {...base} />);
    expect(screen.getByText(/no orders yet/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /go to the store/i })).toHaveAttribute(
      "href",
      "/store"
    );
  });

  it("lists an order with its short id, status, lines and total", () => {
    render(<AccountView {...base} orders={[order]} />);
    const row = screen.getByRole("listitem", { name: /order #abcd1234/i });
    expect(within(row).getByText("#ABCD1234")).toBeInTheDocument();
    expect(within(row).getByText("pending")).toBeInTheDocument();
    expect(within(row).getByText("C • Corduroy Black 01 (M) x 2")).toBeInTheDocument();
    // Old orders were saved with the all-caps name. They are shown in the shared casing.
    expect(within(row).getByText("C • Black Acid Wash 01 x 1")).toBeInTheDocument();
    expect(within(row).getByText("₱1,598")).toBeInTheDocument();
    expect(screen.queryByText(/no orders yet/i)).not.toBeInTheDocument();
  });

  it("shows the dashboard link to admins only", () => {
    const { rerender } = render(<AccountView {...base} />);
    expect(screen.queryByRole("link", { name: /dashboard/i })).not.toBeInTheDocument();
    rerender(<AccountView {...base} isAdmin />);
    expect(screen.getByRole("link", { name: /dashboard/i })).toHaveAttribute("href", "/admin");
  });

  it("links back to the homepage", () => {
    render(<AccountView {...base} />);
    expect(screen.getByRole("link", { name: "Back to home" })).toHaveAttribute("href", "/");
  });

  it("has a sign out button", () => {
    render(<AccountView {...base} />);
    expect(screen.getByRole("button", { name: /sign out/i })).toBeInTheDocument();
  });
});
