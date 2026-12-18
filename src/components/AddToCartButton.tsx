"use client";

import type { Product } from "@/types/product";
import { addToCart } from "@/lib/cart";

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({
  product,
}: AddToCartButtonProps) {
  function handleAddToCart() {
    const cart = JSON.parse(localStorage.getItem("nova-cart") || "[]");
    const updatedCart = addToCart(cart, product);

    localStorage.setItem("nova-cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("storage"));
    alert(`${product.name} added to cart!`);
  }

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      disabled={product.stock <= 0}
      className="rounded-full bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
    >
      {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
    </button>
  );
}