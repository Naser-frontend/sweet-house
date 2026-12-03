import { ImagePlus, Pencil, Plus, Save, Search, Trash2, X } from "lucide-react";
import { useMemo, useState } from "react";

import cakesImage from "../../assets/image/catagory-img/cakes.jpg";
import cookiesImage from "../../assets/image/catagory-img/cookies.jpg";
import candyImage from "../../assets/image/catagory-img/candy.jpg";
import chocolateImage from "../../assets/image/catagory-img/chocolat.jpg";
import products from "../../data/products";
import AdminLayout from "../layouts/AdminLayout";

const categoryData = [
  { name: "Cakes", description: "Delicious cakes for every occasion.", image: cakesImage, status: "Active" },
  { name: "Cookies", description: "Fresh and crispy cookies.", image: cookiesImage, status: "Active" },
  { name: "Candy", description: "Sweet candies for everyone.", image: candyImage, status: "Active" },
  { name: "Chocolate", description: "Rich and delicious chocolates.", image: chocolateImage, status: "Active" },
].map((category) => ({
  ...category,
  productCount: products.filter((product) => product.category === category.name).length,
}));

const emptyForm = {
  name: "",
  description: "",
  image: "",
  status: "Active",
};

function AdminCategories() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryRows, setCategoryRows] = useState(categoryData);
  const [formMode, setFormMode] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [formErrors, setFormErrors] = useState({});
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const filteredCategories = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return categoryRows.filter((category) => category.name.toLowerCase().includes(normalizedSearch));
  }, [categoryRows, searchTerm]);

  function openAddForm() {
    setFormMode("add");
    setFormData(emptyForm);
    setFormErrors({});
    setSuccessMessage("");
  }

  function openEditForm(category) {
    setFormMode("edit");
    setFormData({
      name: category.name,
      description: category.description,
      image: category.image,
      status: category.status,
      originalName: category.name,
    });
    setFormErrors({});
    setSuccessMessage("");
  }

  function closeForm() {
    setFormMode(null);
    setFormErrors({});
  }

  function handleFormChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({ ...currentData, [name]: value }));
    setFormErrors((currentErrors) => ({ ...currentErrors, [name]: "" }));
  }

  function validateForm() {
    const errors = {};

    if (!formData.name.trim()) errors.name = "Category name is required.";
    if (!formData.description.trim()) errors.description = "Description is required.";
    if (!formData.image.trim()) errors.image = "Image is required.";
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

    const savedCategory = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      image: formData.image.trim(),
      status: formData.status,
      productCount: formMode === "edit"
        ? categoryRows.find((category) => category.name === formData.originalName)?.productCount || 0
        : 0,
    };

    setCategoryRows((currentCategories) => {
      if (formMode === "edit") {
        return currentCategories.map((category) => (
          category.name === formData.originalName ? savedCategory : category
        ));
      }

      return [...currentCategories, savedCategory];
    });
    setSuccessMessage(formMode === "add" ? "Category added successfully." : "Category updated successfully.");
    closeForm();
  }

  function openDeleteDialog(category) {
    setCategoryToDelete(category);
    setSuccessMessage("");
  }

  function closeDeleteDialog() {
    setCategoryToDelete(null);
  }

  function confirmDelete() {
    if (!categoryToDelete) return;

    setCategoryRows((currentCategories) => (
      currentCategories.filter((category) => category.name !== categoryToDelete.name)
    ));
    setSuccessMessage(`${categoryToDelete.name} was deleted successfully.`);
    closeDeleteDialog();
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
                Categories
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
                Organize your sweet collection by category and keep the catalog easy to explore.
              </p>
            </div>

            <button
              type="button"
              onClick={openAddForm}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-pink-500 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:ring-offset-2 sm:w-auto"
            >
              <Plus size={18} strokeWidth={2.2} aria-hidden="true" />
              Add Category
            </button>
          </div>
        </section>

        {formMode && (
          <section className="mt-6 rounded-2xl border border-pink-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-500">
                  Category details
                </p>
                <h2 className="mt-2 text-xl font-extrabold text-[#25191d] sm:text-2xl">
                  {formMode === "add" ? "Add Category" : "Edit Category"}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeForm}
                aria-label="Close category form"
                className="rounded-lg p-2 text-gray-500 transition hover:bg-pink-50 hover:text-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-200"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 grid gap-5 lg:grid-cols-2">
              <div>
                <label htmlFor="category-name" className="text-sm font-semibold text-[#25191d]">
                  Category Name
                </label>
                <input
                  id="category-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleFormChange}
                  placeholder="Cakes"
                  className="mt-2 w-full rounded-xl border border-pink-100 bg-[#fffafc] px-3 py-3 text-sm text-[#25191d] outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                />
                {formErrors.name && <p className="mt-1 text-xs text-red-600">{formErrors.name}</p>}
              </div>

              <div>
                <label htmlFor="category-status" className="text-sm font-semibold text-[#25191d]">
                  Status
                </label>
                <select
                  id="category-status"
                  name="status"
                  value={formData.status}
                  onChange={handleFormChange}
                  className="mt-2 w-full rounded-xl border border-pink-100 bg-[#fffafc] px-3 py-3 text-sm text-[#25191d] outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
                {formErrors.status && <p className="mt-1 text-xs text-red-600">{formErrors.status}</p>}
              </div>

              <div>
                <label htmlFor="category-image" className="text-sm font-semibold text-[#25191d]">
                  Category Image URL
                </label>
                <div className="relative">
                  <ImagePlus size={18} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-pink-400" />
                  <input
                    id="category-image"
                    name="image"
                    type="text"
                    value={formData.image}
                    onChange={handleFormChange}
                    placeholder="Paste an image URL"
                    className="mt-2 w-full rounded-xl border border-pink-100 bg-[#fffafc] py-3 pl-10 pr-3 text-sm text-[#25191d] outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                  />
                </div>
                {formErrors.image && <p className="mt-1 text-xs text-red-600">{formErrors.image}</p>}
              </div>

              <div className="lg:col-span-2">
                <label htmlFor="category-description" className="text-sm font-semibold text-[#25191d]">
                  Description
                </label>
                <textarea
                  id="category-description"
                  name="description"
                  rows="4"
                  value={formData.description}
                  onChange={handleFormChange}
                  placeholder="Describe this category"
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
                  {formMode === "add" ? "Save Category" : "Update Category"}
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
                Category Catalog
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {filteredCategories.length} of {categoryRows.length} categories shown
              </p>
            </div>

            <label className="relative block sm:w-72">
              <span className="sr-only">Search categories by name</span>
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
                placeholder="Search categories"
                className="w-full rounded-xl border border-pink-100 bg-[#fffafc] py-3 pl-10 pr-3 text-sm text-[#25191d] outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
              />
            </label>
          </div>

          <div className="mt-6 overflow-x-auto rounded-xl border border-pink-100">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-[#fff8fa] text-xs uppercase tracking-[0.12em] text-gray-500">
                <tr>
                  <th scope="col" className="px-4 py-4 font-bold">Category</th>
                  <th scope="col" className="px-4 py-4 font-bold">Description</th>
                  <th scope="col" className="px-4 py-4 font-bold">Products</th>
                  <th scope="col" className="px-4 py-4 font-bold">Status</th>
                  <th scope="col" className="px-4 py-4 text-right font-bold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-pink-100 bg-white">
                {filteredCategories.length > 0 ? (
                  filteredCategories.map((category) => (
                    <tr key={category.name} className="text-gray-600 transition hover:bg-pink-50/50">
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-14 shrink-0 overflow-hidden rounded-lg bg-pink-50">
                            <img
                              src={category.image}
                              alt={`${category.name} category`}
                              className="h-full w-full object-cover"
                              loading="lazy"
                            />
                          </div>
                          <span className="font-bold text-[#25191d]">{category.name}</span>
                        </div>
                      </td>
                      <td className="max-w-sm px-4 py-4 leading-6">{category.description}</td>
                      <td className="whitespace-nowrap px-4 py-4 font-semibold text-pink-600">
                        {category.productCount} products
                      </td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${
                          category.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}>
                          {category.status}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="flex justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => openEditForm(category)}
                            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-pink-600 transition hover:bg-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-200"
                          >
                            <Pencil size={15} aria-hidden="true" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => openDeleteDialog(category)}
                            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-200"
                          >
                            <Trash2 size={15} aria-hidden="true" />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-4 py-12 text-center text-sm text-gray-500">
                      No categories match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {categoryToDelete && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#25191d]/35 p-4 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-category-title"
          >
            <div className="w-full max-w-md rounded-2xl border border-pink-100 bg-white p-6 shadow-[0_20px_50px_rgba(37,25,29,0.2)] sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                    Confirm deletion
                  </p>
                  <h2 id="delete-category-title" className="mt-2 text-xl font-extrabold text-[#25191d]">
                    Delete this category?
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
                Are you sure you want to delete <span className="font-bold text-[#25191d]">{categoryToDelete.name}</span>? This action only changes the current local mock data.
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
                  Delete Category
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

export default AdminCategories;
