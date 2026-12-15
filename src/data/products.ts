export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  hoverImage?: string;
  isNew?: boolean;
  /** Shown in the Best Sellers row. No product is flagged yet, so that row stays hidden. */
  isBestSeller?: boolean;
  isPremium?: boolean;
  description: string;
  details: string[];
  additionalImages?: string[];
  videoUrl?: string;
  stock: number;
  stockPerSize?: Record<string, number>;
  sizes?: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "C • Corduroy Black 01",
    price: 799.0,
    category: "Tops",
    image: "/images/products/C-CB-01.jpg",
    hoverImage: "/images/products/C-CB-01.jpg",
    isNew: true,
    isPremium: true,
    description:
      "Premium corduroy texture meets the signature black-on-black code, meticulously stitched.",
    details: [
      "Premium Corduroy Fabric",
      "High-density Stealth Black stitching",
      "Signature oversized fit"
    ],
    additionalImages: [
      "/images/products/C-CB-01-detail-1.jpg",
      "/images/products/C-CB-01-detail-2.jpg",
      "/images/products/C-CB-01-detail-3.jpg"
    ],
    stock: 24,
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"]
  },
  {
    id: "2",
    name: "C • Corduroy Brown 03",
    price: 799.0,
    category: "Tops",
    image: "/images/products/C-CBR-03.jpg",
    hoverImage: "/images/products/C-CBR-03.jpg",
    isNew: true,
    description:
      "Rooted in the hustle, grounded by the street. A deep earth tone for the steady and the solid.",
    details: ["Premium Corduroy Fabric", "Reinforced tonal stitching", "Signature oversized fit"],
    stock: 12,
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"]
  },
  {
    id: "3",
    name: "C • Corduroy White 02",
    price: 799.0,
    category: "Tops",
    image: "/images/products/C-CW-02.jpg",
    hoverImage: "/images/products/C-CW-02.jpg",
    isNew: true,
    description: "Pristine white corduroy featuring the high-density white-on-white stitched code.",
    details: [
      "Premium Corduroy Fabric",
      "High-density white-on-white stitching",
      "Signature oversized fit"
    ],
    additionalImages: [
      "/images/products/C-CW-02-detail-1.jpg",
      "/images/products/C-CW-02-detail-2.jpg",
      "/images/products/C-CW-02-detail-3.jpg",
      "/images/products/C-CW-02-detail-4.jpg"
    ],
    stock: 8,
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"]
  },
  {
    id: "4",
    name: "C • Black Acid Wash 01",
    price: 799.0,
    category: "Tops",
    image: "/images/products/C-AW-01.jpg",
    hoverImage: "/images/products/C-AW-01.jpg",
    isNew: true,
    description: "A little toxic. Signature acid-washed finish with meticulously stitched details.",
    details: ["Limited Edition Acid Wash", "Hand-finished texture", "Premium stitched detailing"],
    additionalImages: [
      "/images/products/C-AW-01-detail-1.jpg",
      "/images/products/C-AW-01-detail-2.jpg",
      "/images/products/C-AW-01-detail-3.jpg"
    ],
    stock: 15,
    stockPerSize: { S: 1, M: 2, L: 3, XL: 4, "2XL": 5, "3XL": 0 },
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"]
  }
];
