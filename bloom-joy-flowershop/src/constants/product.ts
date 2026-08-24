export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  tag?: string;
  description: string;
  stock: number;
  deliveryTime: string;
  flowers: {
    name: string;
    count: number;
    id: string;
  }[];
}
export const products: Product[] = [
  {
    id: "bouquet-1",
    name: "Sunshine Bouquet",
    price: 899,
    image: "/img/sunshine.webp",
    tag: "Best Seller",
    description:
      "A bright and cheerful arrangement featuring bold blooms that bring instant joy. Perfect for birthdays, congratulations, or just because.",
    stock: 24,
    flowers: [{ name: "Sunflowers", count: 5, id: "flower-sunflower" }],
    deliveryTime: "Same-day available in select areas",
  },
  {
    id: "bouquet-2",
    name: "Pastel Petals",
    price: 1499,
    image: "/img/pastel-petal.webp",
    description:
      "Soft pastels and delicate textures come together for a dreamy bouquet. A lovely choice for anniversaries and heartfelt gifts.",
    stock: 18,
    flowers: [
      { name: "Peonies", count: 4, id: "flower-peonies" },
      { name: "Roses", count: 6, id: "flower-lightyelloww-roses" },
      { name: "Lisianthus", count: 5, id: "flower-lisianthus" },
    ],
    deliveryTime: "1-2 business days",
  },
  {
    id: "bouquet-3",
    name: "Tropical Joy",
    price: 1199,
    image: "/img/tropical-joy.webp",
    description:
      "Vibrant tropical colors and striking leaves that make a statement. Bring island vibes to any room.",
    stock: 12,
    flowers: [
      { name: "Heliconia", count: 3, id: "flower-heliconia" },
      { name: "Anthurium", count: 5, id: "flower-anthurium" },
      { name: "Bird of Paradise", count: 4, id: "flower-bird-of-paradise" },
      { name: "Monstera Leaves", count: 6, id: "flower-monstera-leaves" },
    ],
    deliveryTime: "Next-day delivery",
  },
  {
    id: "bouquet-4",
    name: "Romance Classic",
    price: 799,
    image: "/img/romantic-classic.webp",
    tag: "Best Seller",
    description:
      "Timeless and elegant, this bouquet showcases rich tones and classic blooms. A romantic gesture that never goes out of style.",
    stock: 20,
    flowers: [{ name: "Red Roses", count: 12, id: "flower-red-roses" }],
    deliveryTime: "Same-day available",
  },
  {
    id: "bouquet-5",
    name: "Spring Meadow",
    price: 699,
    image: "/img/spring-meadow.webp",
    description:
      "A meadow-inspired mix of seasonal wildflowers in lively hues. Casual, fresh, and full of charm.",
    stock: 30,
    flowers: [
      { name: "Daisies", count: 8, id: "flower-daisies" },
      { name: "Lavender", count: 10, id: "flower-lavender" },
      { name: "Snapdragons", count: 6, id: "flower-snapdragons" },
      { name: "Seasonal Filler", count: 8, id: "flower-seasonal-filler" },
    ],
    deliveryTime: "2-3 business days",
  },
  {
    id: "bouquet-6",
    name: "Lavender Dream",
    price: 999,
    image: "/img/lavender-dream.webp",
    description:
      "A soothing palette of purples and soft textures. Calm and classy for any thoughtful occasion.",
    stock: 16,
    flowers: [
      { name: "Lavender", count: 12, id: "flower-lavender" },
      { name: "Roses", count: 6, id: "flower-red-roses" },
    ],
    deliveryTime: "Next-day delivery",
  },
];


export interface NewProduct {
  title: string;
  slug: string;
  price: number;
  product_id: string;
  product_description: string;
  stock: number;
  tag: string;
  devliveryTime: string;
  image: Image[];
  productdetailComponents: ProductDetailComponent[];
}

export interface Image {
  id: string;
  name: string;
  alternativeText: string | null;
  caption: string | null;
  width: number;
  height: number;
  formats: ImageFormats;
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: string | null;
}

export interface ImageFormats {
  small?: ImageFormat;
  medium?: ImageFormat;
  thumbnail?: ImageFormat;
}

export interface ImageFormat {
  ext: string;
  url: string;
  hash: string;
  mime: string;
  name: string;
  path: string | null;
  size: number;
  width: number;
  height: number;
  sizeInBytes: number;
}

export interface ProductDetailComponent {
  __component: string; // "section.product-composition"
  id: number;
  details: ProductDetail[];
}

export interface ProductDetail {
  name: string;
  flower_id: string;
  count: number;
}

