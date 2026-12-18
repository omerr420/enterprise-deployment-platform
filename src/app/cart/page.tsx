
"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import type { CartItem } from "@/types/product";
import { getCartTotal, removeFromCart } from "@/lib/cart";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("nova-cart-updated", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("nova-cart-updated", callback);
  };
}

function getSnapshot() {
  return localStorage.getItem("nova-cart") || "[]";
}

function getServerSnapshot() {
  return "[]";
}

export default function CartPage() {
  const cartData = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const items = JSON.parse(cartData) as CartItem[];

  function handleRemove(productId: number) {
    const updatedCart = removeFromCart(items, productId);
    localStorage.setItem("nova-cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("nova-cart-updated"));
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-16">
      <h1 className="text-4xl font-bold">Your Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="mt-12 rounded-2xl bg-gray-50 p-10 text-center">
          <p className="text-lg text-gray-600">Your cart is empty.</p>
          <Link
            href="/products"
            className="mt-6 inline-block rounded-full bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="mt-10">
          <div className="space-y-4">
            {items.map((item) => (
              <article
                key={item.product.id}
                className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border p-5"
              >
                <div className="flex items-center gap-5">
                  <span className="text-5xl">{item.product.image}</span>
                  <div>
                    <h2 className="font-semibold">{item.product.name}</h2>
                    <p className="text-sm text-gray-500">
                      Quantity: {item.quantity}
                    </p>
                    <p className="mt-1 font-semibold text-blue-600">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemove(item.product.id)}
                  className="text-sm font-medium text-red-600 hover:underline"
                >
                  Remove
                </button>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-gray-50 p-6 text-right">
            <p className="text-sm text-gray-500">Order total</p>
            <p className="mt-2 text-3xl font-bold">
              ${getCartTotal(items).toFixed(2)}
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Demo cart only. No payment is processed.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
