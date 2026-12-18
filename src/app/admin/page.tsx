import Link from "next/link";
import { products } from "@/lib/products";

export default function AdminPage() {
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);
  const inventoryValue = products.reduce(
    (sum, product) => sum + product.price * product.stock,
    0,
  );

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-16">
      <Link href="/" className="text-sm text-blue-600 hover:underline">
        ← Back to store
      </Link>

      <h1 className="mt-6 text-4xl font-bold">Admin Dashboard</h1>
      <p className="mt-2 text-gray-500">NOVA STORE inventory overview.</p>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        <div className="rounded-2xl border p-6">
          <p className="text-sm text-gray-500">Total Products</p>
          <p className="mt-2 text-3xl font-bold">{products.length}</p>
        </div>

        <div className="rounded-2xl border p-6">
          <p className="text-sm text-gray-500">Total Stock</p>
          <p className="mt-2 text-3xl font-bold">{totalStock}</p>
        </div>

        <div className="rounded-2xl border p-6">
          <p className="text-sm text-gray-500">Inventory Value</p>
          <p className="mt-2 text-3xl font-bold">
            ${inventoryValue.toFixed(2)}
          </p>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="mb-5 text-2xl font-bold">Inventory</h2>

        <div className="overflow-x-auto rounded-2xl border">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-t">
                  <td className="p-4 font-medium">{product.name}</td>
                  <td className="p-4">{product.category}</td>
                  <td className="p-4">${product.price.toFixed(2)}</td>
                  <td className="p-4">{product.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}