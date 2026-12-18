import Link from "next/link";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  return (
    <main>
      <section className="bg-gray-950 px-6 py-24 text-white md:px-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
            Welcome to NOVA STORE
          </p>
          <h1 className="mt-6 max-w-2xl text-5xl font-bold leading-tight md:text-7xl">
            Quality products. Better living.
          </h1>
          <p className="mt-6 max-w-xl leading-7 text-gray-300">
            Discover carefully selected products designed to make everyday
            life better.
          </p>
          <Link
            href="/products"
            className="mt-9 inline-block rounded-full bg-blue-600 px-8 py-4 font-semibold text-white hover:bg-blue-700"
          >
            Explore Products
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:px-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              Our collection
            </p>
            <h2 className="mt-3 text-3xl font-bold">Featured Products</h2>
          </div>
          <Link href="/products" className="font-semibold text-blue-600">
            View all products →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.filter((product) => product.featured).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section id="about" className="bg-gray-50 px-6 py-20 md:px-16">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-bold">About NOVA STORE</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-600">
            We bring together quality, simplicity, and a convenient shopping
            experience. Explore our collection and find products for everyday
            life.
          </p>
        </div>
      </section>
    </main>
  );
}