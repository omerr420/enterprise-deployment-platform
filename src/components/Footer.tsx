import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t bg-gray-50 px-6 py-10 md:px-16">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 sm:flex-row">
        <div>
          <Link href="/" className="text-2xl font-bold">
            NOVA<span className="text-blue-600">.</span>
          </Link>
          <p className="mt-2 text-sm text-gray-500">
            Quality products. Better living.
          </p>
        </div>

        <div className="flex gap-6 text-sm text-gray-600">
          <Link href="/products">Products</Link>
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t pt-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} NOVA STORE. All rights reserved.
      </div>
    </footer>
  );
}