import { Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";

import products from "../../data/products";
import AdminLayout from "../layouts/AdminLayout";

const inventoryByProductId = {
  "chocolate-cake": { price: 1500, stock: 12 },
  "strawberry-cupcake": { price: 600, stock: 24 },
  "vanilla-cake": { price: 1300, stock: 8 },
  "chocolate-cookies": { price: 800, stock: 18 },
  "candy-mix": { price: 600, stock: 0 },
  "chocolate-brownie": { price: 400, stock: 15 },
  "macaron-box": { price: 1200, stock: 6 },
  "dark-chocolate": { price: 900, stock: 0 },
};

const categories = ["All", ...new Set(products.map((product) => product.category))];

const productRows = products.map((product) => ({
  ...product,
  ...inventoryByProductId[product.id],
}));

function AdminProducts() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return productRows.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(normalizedSearch);
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <AdminLayout>
      <div className="min-w-0">
        <section className="rounded-3xl border border-pink-100 bg-gradient-to-br from-[#fff7fa] via-[#fff0f5] to-[#ffddea] p-6 shadow-[0_14px_34px_rgba(236,72,153,0.1)] sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-pink-500 sm:text-sm">
                Store catalog
              </p>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#25191d] sm:text-4xl">
                Products
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
                Review your sweet collection, stock levels, and product availability.
              </p>
            </div>

            <button
              type="button"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-pink-500 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:ring-offset-2 sm:w-auto"
            >
              <Plus size={18} strokeWidth={2.2} aria-hidden="true" />
              Add Product
            </button>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-pink-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-[#25191d] sm:text-2xl">
                Product Catalog
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {filteredProducts.length} of {productRows.length} products shown
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-[minmax(220px,1fr)_180px] lg:w-[480px]">
              <label className="relative block">
                <span className="sr-only">Search products by name</span>
                <Search
                  size={18}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-pink-400"
                />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search products"
                  className="w-full rounded-xl border border-pink-100 bg-[#fffafc] py-3 pl-10 pr-3 text-sm text-[#25191d] outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                />
              </label>

              <label>
                <span className="sr-only">Filter products by category</span>
                <select
                  value={selectedCategory}
                  onChange={(event) => setSelectedCategory(event.target.value)}
                  className="w-full rounded-xl border border-pink-100 bg-[#fffafc] px-3 py-3 text-sm text-[#25191d] outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category === "All" ? "All categories" : category}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-xl border border-pink-100">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-[#fff8fa] text-xs uppercase tracking-[0.12em] text-gray-500">
                <tr>
                  <th scope="col" className="px-4 py-4 font-bold">Product</th>
                  <th scope="col" className="px-4 py-4 font-bold">Category</th>
                  <th scope="col" className="px-4 py-4 font-bold">Price</th>
                  <th scope="col" className="px-4 py-4 font-bold">Stock</th>
                  <th scope="col" className="px-4 py-4 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-pink-100 bg-white">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => {
                    const isInStock = product.stock > 0;

                    return (
                      <tr key={product.id} className="text-gray-600 transition hover:bg-pink-50/50">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-pink-50">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="h-full w-full object-cover"
                                loading="lazy"
                              />
                            </div>
                            <span className="font-bold text-[#25191d]">{product.name}</span>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-4 py-4">{product.category}</td>
                        <td className="whitespace-nowrap px-4 py-4 font-semibold text-pink-600">
                          {product.price.toLocaleString()} AFN
                        </td>
                        <td className="whitespace-nowrap px-4 py-4">{product.stock} units</td>
                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${
                              isInStock ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                            }`}
                          >
                            {isInStock ? "Active" : "Out of Stock"}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="5" className="px-4 py-12 text-center text-sm text-gray-500">
                      No products match your search or category filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AdminLayout>
  );
}

export default AdminProducts;
