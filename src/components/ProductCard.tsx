import Link from "next/link";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/products/${product.id}`}>
        <div className="flex h-52 items-center justify-center bg-gray-50 text-7xl">
          {product.image}
        </div>

        <div className="p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
            {product.category}
          </p>

          <h3 className="mt-2 font-semibold">{product.name}</h3>

          <p className="mt-2 text-sm text-gray-500">
            {product.description}
          </p>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-lg font-bold text-blue-600">
              ${product.price.toFixed(2)}
            </span>

            <span className="text-sm font-medium text-blue-600">
              View details →
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}