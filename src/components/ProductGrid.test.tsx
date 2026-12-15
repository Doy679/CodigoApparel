import { render, screen } from "@testing-library/react";
import type { Product } from "@/data/products";
import ProductGrid from "./ProductGrid";

const make = (id: string, name: string, flags: Partial<Product> = {}): Product => ({
  id,
  name,
  price: 799,
  image: "/x.jpg",
  category: "Tops",
  description: "",
  details: [],
  stock: 1,
  ...flags
});

let mockState: { products: Product[]; loading: boolean; error: string | null };

jest.mock("../hooks/useProducts", () => ({ useProducts: () => mockState }));
jest.mock("./ProductList", () => ({
  __esModule: true,
  PRODUCT_GRID_CLASSES: "grid",
  default: ({ products }: { products: Product[] }) => (
    <ul>
      {products.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  )
}));

const catalogue = [
  make("1", "New One", { isNew: true }),
  make("2", "Old One"),
  make("3", "Hit One", { isBestSeller: true })
];

beforeEach(() => {
  mockState = { products: catalogue, loading: false, error: null };
});

describe("ProductGrid", () => {
  it("shows every product by default", () => {
    render(<ProductGrid title="You might also like" />);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("New Drops shows only products flagged as new", () => {
    render(<ProductGrid title="New Drops" source="new-drops" />);
    expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual(["New One"]);
  });

  it("Best Sellers shows only products flagged as best sellers", () => {
    render(<ProductGrid title="Best Sellers" source="best-sellers" hideWhenEmpty />);
    expect(screen.getByRole("heading", { name: "Best Sellers" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Hit One"]);
  });

  it("hides the Best Sellers row when nothing is flagged", () => {
    mockState = { products: [make("1", "New One", { isNew: true })], loading: false, error: null };
    const { container } = render(
      <ProductGrid title="Best Sellers" source="best-sellers" hideWhenEmpty />
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("does not flash a loading row for a row that hides when empty", () => {
    mockState = { products: [], loading: true, error: null };
    const { container } = render(
      <ProductGrid title="Best Sellers" source="best-sellers" hideWhenEmpty />
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("keeps the empty message for a row that does not hide", () => {
    mockState = { products: [], loading: false, error: null };
    render(<ProductGrid title="New Drops" source="new-drops" />);
    expect(screen.getByText(/no products available right now/i)).toBeInTheDocument();
  });
});
