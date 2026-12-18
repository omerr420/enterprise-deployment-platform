"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCart = () => {
      const cart = JSON.parse(
        localStorage.getItem("nova-cart") || "[]",
      );
      setCartCount(
        cart.reduce(
          (total: number, item: { quantity: number }) =>
            total + item.quantity,
          0,
        ),
      );
    };

    updateCart();
    window.addEventListener("storage", updateCart);

    return () => window.removeEventListener("storage", updateCart);
  }, []);

  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-5 md:px-16">
      <Link href="/" className="text-2xl font-bold tracking-tight">
        NOVA<span className="text-blue-600">.</span>
      </Link>

      <nav className="hidden gap-8 text-sm font-medium md:flex">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        <Link href="/products" className="hover:text-blue-600">Products</Link>
        <Link href="/#about" className="hover:text-blue-600">About</Link>
      </nav>

      <div className="flex items-center gap-5">
        <Link href="/login" className="text-sm font-medium hover:text-blue-600">
          Login
        </Link>
        <Link
          href="/cart"
          className="rounded-full bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-600"
        >
          Cart ({cartCount})
        </Link>
      </div>
    </header>
  );
}