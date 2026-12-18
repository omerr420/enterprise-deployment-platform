import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductById } from "@/lib/products";
import AddToCartButton from "@/components/AddToCartButton";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(Number(id));

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-16">
      <Link href="/products" className="text-sm text-blue-600 hover:underline">
        ← Back to products
      </Link>

      <div className="mt-10 grid gap-12 md:grid-cols-2">
        <div className="flex min-h-80 items-center justify-center rounded-3xl bg-gray-50 text-9xl">
          {product.image}
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            {product.category}
          </p>

          <h1 className="mt-3 text-4xl font-bold">{product.name}</h1>

          <p className="mt-5 leading-7 text-gray-600">
            {product.description}
          </p>

          <p className="mt-6 text-3xl font-bold text-blue-600">
            ${product.price.toFixed(2)}
          </p>

          <p className="mt-3 text-sm text-gray-500">
            {product.stock > 0
              ? `${product.stock} items in stock`
              : "Out of stock"}
          </p>

          <div className="mt-8">
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </main>
  );
}