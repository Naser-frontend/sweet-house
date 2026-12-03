import { ImagePlus, Pencil, Plus, Save, Search, Trash2, X } from "lucide-react";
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

const initialProductRows = products.map((product) => ({
  ...product,
  ...inventoryByProductId[product.id],
  status: inventoryByProductId[product.id].stock > 0 ? "Active" : "Out of Stock",
}));

const emptyForm = {
  name: "",
  category: "Cakes",
  price: "",
  description: "",
  image: "",
  stock: "",
  status: "Active",
};

function AdminProducts() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [productRows, setProductRows] = useState(initialProductRows);
  const [formMode, setFormMode] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [formErrors, setFormErrors] = useState({});
  const [productToDelete, setProductToDelete] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return productRows.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(normalizedSearch);
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [productRows, searchTerm, selectedCategory]);

  function openAddForm() {
    setFormMode("add");
    setFormData(emptyForm);
    setFormErrors({});
    setSuccessMessage("");
  }

  function openEditForm(product) {
    setFormMode("edit");
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      description: product.description,
      image: product.image,
      stock: product.stock,
      status: product.status,
      id: product.id,
    });
    setFormErrors({});
    setSuccessMessage("");
  }

  function closeForm() {
    setFormMode(null);
    setFormErrors({});
  }

  function openDeleteDialog(product) {
    setProductToDelete(product);
    setSuccessMessage("");
  }

  function closeDeleteDialog() {
    setProductToDelete(null);
  }

  function confirmDelete() {
    if (!productToDelete) return;

    setProductRows((currentProducts) => (
      currentProducts.filter((product) => product.id !== productToDelete.id)
    ));
    setSuccessMessage(`${productToDelete.name} was deleted successfully.`);
    closeDeleteDialog();
  }

  function handleFormChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({ ...currentData, [name]: value }));
    setFormErrors((currentErrors) => ({ ...currentErrors, [name]: "" }));
  }

  function validateForm() {
    const errors = {};

    if (!formData.name.trim()) errors.name = "Product name is required.";
    if (!formData.category) errors.category = "Category is required.";
    if (formData.price === "" || Number(formData.price) < 0) errors.price = "Enter a valid price.";
    if (!formData.description.trim()) errors.description = "Description is required.";
    if (formData.stock === "" || Number(formData.stock) < 0) errors.stock = "Enter a valid stock quantity.";
    if (!formData.status) errors.status = "Status is required.";

    return errors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const errors = validateForm();

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const savedProduct = {
      ...formData,
      id: formData.id || `mock-product-${Date.now()}`,
      price: Number(formData.price),
      stock: Number(formData.stock),
      image: formData.image || products[0].image,
    };

    setProductRows((currentProducts) => {
      if (formMode === "edit") {
        return currentProducts.map((product) => (
          product.id === savedProduct.id ? { ...product, ...savedProduct } : product
        ));
      }

      return [...currentProducts, savedProduct];
    });
    setSuccessMessage(formMode === "add" ? "Product added successfully." : "Product updated successfully.");
    closeForm();
  }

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
              onClick={openAddForm}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-pink-500 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:ring-offset-2 sm:w-auto"
            >
              <Plus size={18} strokeWidth={2.2} aria-hidden="true" />
              Add Product
            </button>
          </div>
        </section>

        {formMode && (
          <section className="mt-6 rounded-2xl border border-pink-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-500">
                  Product details
                </p>
                <h2 className="mt-2 text-xl font-extrabold text-[#25191d] sm:text-2xl">
                  {formMode === "add" ? "Add Product" : "Edit Product"}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeForm}
                aria-label="Close product form"
                className="rounded-lg p-2 text-gray-500 transition hover:bg-pink-50 hover:text-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-200"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 grid gap-5 lg:grid-cols-2">
              <div>
                <label htmlFor="product-name" className="text-sm font-semibold text-[#25191d]">
                  Product Name
                </label>
                <input
                  id="product-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleFormChange}
                  placeholder="Chocolate Cake"
                  className="mt-2 w-full rounded-xl border border-pink-100 bg-[#fffafc] px-3 py-3 text-sm text-[#25191d] outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                />
                {formErrors.name && <p className="mt-1 text-xs text-red-600">{formErrors.name}</p>}
              </div>

              <div>
                <label htmlFor="product-category" className="text-sm font-semibold text-[#25191d]">
                  Category
                </label>
                <select
                  id="product-category"
                  name="category"
                  value={formData.category}
                  onChange={handleFormChange}
                  className="mt-2 w-full rounded-xl border border-pink-100 bg-[#fffafc] px-3 py-3 text-sm text-[#25191d] outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                >
                  {categories.filter((category) => category !== "All").map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
                {formErrors.category && <p className="mt-1 text-xs text-red-600">{formErrors.category}</p>}
              </div>

              <div>
                <label htmlFor="product-price" className="text-sm font-semibold text-[#25191d]">
                  Price (AFN)
                </label>
                <input
                  id="product-price"
                  name="price"
                  type="number"
                  min="0"
                  value={formData.price}
                  onChange={handleFormChange}
                  placeholder="1500"
                  className="mt-2 w-full rounded-xl border border-pink-100 bg-[#fffafc] px-3 py-3 text-sm text-[#25191d] outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                />
                {formErrors.price && <p className="mt-1 text-xs text-red-600">{formErrors.price}</p>}
              </div>

              <div>
                <label htmlFor="product-stock" className="text-sm font-semibold text-[#25191d]">
                  Stock Quantity
                </label>
                <input
                  id="product-stock"
                  name="stock"
                  type="number"
                  min="0"
                  value={formData.stock}
                  onChange={handleFormChange}
                  placeholder="12"
                  className="mt-2 w-full rounded-xl border border-pink-100 bg-[#fffafc] px-3 py-3 text-sm text-[#25191d] outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                />
                {formErrors.stock && <p className="mt-1 text-xs text-red-600">{formErrors.stock}</p>}
              </div>

              <div>
                <label htmlFor="product-image" className="text-sm font-semibold text-[#25191d]">
                  Product Image URL
                </label>
                <div className="relative">
                  <ImagePlus size={18} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-pink-400" />
                  <input
                    id="product-image"
                    name="image"
                    type="text"
                    value={formData.image}
                    onChange={handleFormChange}
                    placeholder="Paste an image URL"
                    className="mt-2 w-full rounded-xl border border-pink-100 bg-[#fffafc] py-3 pl-10 pr-3 text-sm text-[#25191d] outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="product-status" className="text-sm font-semibold text-[#25191d]">
                  Product Status
                </label>
                <select
                  id="product-status"
                  name="status"
                  value={formData.status}
                  onChange={handleFormChange}
                  className="mt-2 w-full rounded-xl border border-pink-100 bg-[#fffafc] px-3 py-3 text-sm text-[#25191d] outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                >
                  <option value="Active">Active</option>
                  <option value="Out of Stock">Out of Stock</option>
                </select>
                {formErrors.status && <p className="mt-1 text-xs text-red-600">{formErrors.status}</p>}
              </div>

              <div className="lg:col-span-2">
                <label htmlFor="product-description" className="text-sm font-semibold text-[#25191d]">
                  Description
                </label>
                <textarea
                  id="product-description"
                  name="description"
                  rows="4"
                  value={formData.description}
                  onChange={handleFormChange}
                  placeholder="Describe this sweet product"
                  className="mt-2 w-full resize-y rounded-xl border border-pink-100 bg-[#fffafc] px-3 py-3 text-sm leading-6 text-[#25191d] outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                />
                {formErrors.description && <p className="mt-1 text-xs text-red-600">{formErrors.description}</p>}
              </div>

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end lg:col-span-2">
                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-xl border border-pink-200 px-5 py-3 text-sm font-bold text-pink-600 transition hover:bg-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-pink-500 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:ring-offset-2"
                >
                  <Save size={18} strokeWidth={2.1} aria-hidden="true" />
                  {formMode === "add" ? "Save Product" : "Update Product"}
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="mt-6 rounded-2xl border border-pink-100 bg-white p-5 shadow-sm sm:p-6">
          {successMessage && (
            <div
              role="status"
              className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700"
            >
              <span>{successMessage}</span>
              <button
                type="button"
                onClick={() => setSuccessMessage("")}
                aria-label="Dismiss success message"
                className="rounded-md p-1 text-green-700 transition hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-300"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          )}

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
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead className="bg-[#fff8fa] text-xs uppercase tracking-[0.12em] text-gray-500">
                <tr>
                  <th scope="col" className="px-4 py-4 font-bold">Product</th>
                  <th scope="col" className="px-4 py-4 font-bold">Category</th>
                  <th scope="col" className="px-4 py-4 font-bold">Price</th>
                  <th scope="col" className="px-4 py-4 font-bold">Stock</th>
                  <th scope="col" className="px-4 py-4 font-bold">Status</th>
                  <th scope="col" className="px-4 py-4 text-right font-bold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-pink-100 bg-white">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => {
                    const isActive = product.status === "Active" && product.stock > 0;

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
                              isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                            }`}
                          >
                            {isActive ? "Active" : "Out of Stock"}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <div className="flex justify-end gap-1">
                            <button
                              type="button"
                              onClick={() => openEditForm(product)}
                              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-pink-600 transition hover:bg-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-200"
                            >
                              <Pencil size={15} aria-hidden="true" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => openDeleteDialog(product)}
                              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-200"
                            >
                              <Trash2 size={15} aria-hidden="true" />
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="6" className="px-4 py-12 text-center text-sm text-gray-500">
                      No products match your search or category filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {productToDelete && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#25191d]/35 p-4 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-product-title"
          >
            <div className="w-full max-w-md rounded-2xl border border-pink-100 bg-white p-6 shadow-[0_20px_50px_rgba(37,25,29,0.2)] sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                    Confirm deletion
                  </p>
                  <h2 id="delete-product-title" className="mt-2 text-xl font-extrabold text-[#25191d]">
                    Delete this product?
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeDeleteDialog}
                  aria-label="Close delete confirmation"
                  className="rounded-lg p-2 text-gray-500 transition hover:bg-pink-50 hover:text-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-200"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              <p className="mt-4 text-sm leading-6 text-gray-600">
                Are you sure you want to delete <span className="font-bold text-[#25191d]">{productToDelete.name}</span>? This action only changes the current local mock data.
              </p>
              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeDeleteDialog}
                  className="rounded-xl border border-pink-200 px-5 py-3 text-sm font-bold text-pink-600 transition hover:bg-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-200"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={confirmDelete}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2"
                >
                  <Trash2 size={17} aria-hidden="true" />
                  Delete Product
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

export default AdminProducts;
