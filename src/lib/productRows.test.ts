import type { Product } from "@/data/products";
import { selectRowProducts } from "./productRows";

const make = (id: string, flags: Partial<Product> = {}): Product => ({
  id,
  name: `Product ${id}`,
  price: 799,
  image: "/x.jpg",
  category: "Tops",
  description: "",
  details: [],
  stock: 1,
  ...flags
});

const products = [
  make("1", { isNew: true }),
  make("2", { isNew: true, isBestSeller: true }),
  make("3"),
  make("4", { isBestSeller: true })
];

describe("selectRowProducts", () => {
  it("new drops are the products flagged as new", () => {
    expect(selectRowProducts(products, "new-drops").map((p) => p.id)).toEqual(["1", "2"]);
  });

  it("best sellers are the products flagged as best sellers", () => {
    expect(selectRowProducts(products, "best-sellers").map((p) => p.id)).toEqual(["2", "4"]);
  });

  it("best sellers is empty when nothing is flagged, even if products are new", () => {
    const none = [make("1", { isNew: true }), make("2", { isNew: true })];
    expect(selectRowProducts(none, "best-sellers")).toEqual([]);
  });

  it("the two rows do not share one source", () => {
    const newOnly = [make("1", { isNew: true })];
    expect(selectRowProducts(newOnly, "new-drops")).toHaveLength(1);
    expect(selectRowProducts(newOnly, "best-sellers")).toHaveLength(0);
  });

  it("all returns every product", () => {
    expect(selectRowProducts(products, "all")).toHaveLength(4);
  });
});
