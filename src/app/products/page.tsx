import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function ProductsPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-16 md:px-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
        NOVA COLLECTION
      </p>

      <h1 className="mt-3 text-4xl font-bold">All Products</h1>

      <p className="mt-3 text-gray-600">
        Explore our complete collection of quality products.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}