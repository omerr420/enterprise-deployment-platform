import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "Premium wireless headphones with high-quality sound.",
    category: "Electronics",
    price: 129,
    image: "🎧",
    stock: 25,
    featured: true,
  },
  {
    id: 2,
    name: "Smart Watch",
    description: "A modern smartwatch for everyday productivity.",
    category: "Electronics",
    price: 199,
    image: "⌚",
    stock: 18,
    featured: true,
  },
  {
    id: 3,
    name: "Classic Backpack",
    description: "A practical backpack with a minimalist design.",
    category: "Accessories",
    price: 79,
    image: "🎒",
    stock: 40,
    featured: true,
  },
  {
    id: 4,
    name: "Minimal Sneakers",
    description: "Comfortable sneakers for everyday use.",
    category: "Fashion",
    price: 149,
    image: "👟",
    stock: 12,
    featured: true,
  },
];

export function getProductById(id: number): Product | undefined {
  return products.find((product) => product.id === id);
}