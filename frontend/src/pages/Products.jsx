import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ChevronRight, SlidersHorizontal } from "lucide-react";
import banner from "../assets/image/products-banner.png";
import ProductCard from "../components/ProductCard";

const categories = ["All", "Cakes", "Cookies", "Candy", "Chocolate"];
const priceRanges = [
  { key: "under1000", min: 0, max: 1000 },
  { key: "1000to2000", min: 1000, max: 2000 },
  { key: "2000to3000", min: 2000, max: 3000 },
  { key: "over3000", min: 3000, max: Infinity },
];

function Products() {
  const { t } = useTranslation();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoadError, setHasLoadError] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category");
  const selectedCategory = categories.includes(categoryFromUrl)
    ? categoryFromUrl
    : "All";
  const [selectedPriceRanges, setSelectedPriceRanges] = useState([]);

  useEffect(() => {
    let isMounted = true;

    import("../data/products")
      .then(({ default: loadedProducts }) => {
        if (!Array.isArray(loadedProducts)) {
          throw new Error("Product data is unavailable.");
        }

        if (isMounted) {
          setProducts(loadedProducts);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setHasLoadError(true);
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  function togglePriceRange(key) {
    setSelectedPriceRanges((current) =>
      current.includes(key)
        ? current.filter((item) => item !== key)
        : [...current, key]
    );
  }

  function matchesPrice(price, rangeKey) {
    const range = priceRanges.find((item) => item.key === rangeKey);
    if (!range) return true;
    if (range.key === "under1000") return price < range.max;
    if (range.key === "over3000") return price > range.min;
    if (range.key === "2000to3000") return price > range.min && price <= range.max;
    return price >= range.min && price <= range.max;
  }

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSelectedPrices =
      selectedPriceRanges.length === 0 ||
      selectedPriceRanges.some((range) => matchesPrice(product.price, range));

    return matchesCategory && matchesSelectedPrices;
  });

  function clearFilters() {
    setSearchParams({});
    setSelectedPriceRanges([]);
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fff8fa] pb-12">
      <section className="relative flex min-h-[160px] items-center justify-center overflow-hidden bg-[#ffe8ef] px-4 py-7 sm:min-h-[190px] sm:px-5 sm:py-8">
        <img src={banner} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="relative z-10 text-center">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.3em] text-pink-600 sm:text-xs">{t("productsPage.eyebrow")}</p>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#25191d] sm:text-4xl">{t("productsPage.title")}</h1>
          <div className="mt-3 flex items-center justify-center gap-2 text-xs sm:text-sm">
            <Link to="/" className="text-gray-600 hover:text-pink-600">{t("productsPage.breadcrumbHome")}</Link>
            <ChevronRight size={14} className="text-pink-500 rtl:rotate-180" />
            <span className="font-semibold text-pink-600">{t("productsPage.breadcrumbProducts")}</span>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-start gap-5 px-3 pt-6 sm:px-6 sm:pt-7 lg:grid-cols-[220px_minmax(0,1fr)] lg:px-8">
        <aside className="min-w-0 rounded-xl border border-pink-100 bg-white p-4 shadow-sm">
          <div className="mb-5 flex items-center gap-2">
            <SlidersHorizontal size={18} className="text-pink-500" />
            <h2 className="font-bold text-gray-900">{t("productsPage.filters.title")}</h2>
          </div>
          <h3 className="mb-3 text-sm font-bold text-gray-800">{t("productsPage.filters.categories")}</h3>
          <div className="flex flex-wrap gap-1 lg:flex-col">
            {categories.map((category) => (
              <button key={category} type="button" aria-pressed={selectedCategory === category} onClick={() => setSearchParams(category === "All" ? {} : { category })} className={`rounded-lg px-3 py-2 text-start text-sm transition ${selectedCategory === category ? "bg-pink-100 font-semibold text-pink-600" : "text-gray-600 hover:bg-pink-50 hover:text-pink-500"}`}>
                {t(`catalog.categories.${category.toLowerCase()}`)}
              </button>
            ))}
          </div>
          <div className="mt-5 border-t border-gray-100 pt-4">
            <h3 className="mb-3 text-sm font-bold text-gray-800">{t("productsPage.filters.priceRange")}</h3>
            <div className="space-y-3">
              {priceRanges.map((range) => (
                <label key={range.key} className="flex cursor-pointer items-center gap-2 text-sm text-gray-600">
                  <input type="checkbox" checked={selectedPriceRanges.includes(range.key)} onChange={() => togglePriceRange(range.key)} className="h-4 w-4 accent-pink-500" />
                  {t(`productsPage.filters.ranges.${range.key}`)}
                </label>
              ))}
            </div>
          </div>
          <button type="button" onClick={clearFilters} className="mt-5 text-sm font-semibold text-pink-500 hover:text-pink-700">{t("productsPage.filters.clear")}</button>
        </aside>

        <section className="min-w-0">
          {isLoading ? (
            <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-pink-100 bg-white px-5 py-12 text-center shadow-sm">
              <span className="h-10 w-10 animate-spin rounded-full border-4 border-pink-100 border-t-pink-500" aria-hidden="true" />
              <p className="mt-4 text-sm font-semibold text-gray-700">{t("productsPage.loading")}</p>
            </div>
          ) : hasLoadError ? (
            <div role="alert" className="rounded-xl border border-pink-100 bg-white px-5 py-12 text-center shadow-sm">
              <h2 className="font-bold text-gray-800">{t("productsPage.errorTitle")}</h2>
              <p className="mt-2 text-sm text-gray-500">{t("productsPage.errorMessage")}</p>
            </div>
          ) : (
            <>
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold text-[#25191d] sm:text-2xl">{t("productsPage.collectionTitle")}</h2>
                  <p className="mt-1 text-sm text-gray-500">{t("productsPage.collectionDescription")}</p>
                </div>
                <span className="rounded-full bg-white px-3 py-2 text-xs text-gray-600 shadow-sm sm:text-sm">{t("productsPage.productCount", { count: filteredProducts.length })}</span>
              </div>
              {filteredProducts.length > 0 ? (
                  <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      localizedContent={{
                        name: t(`catalog.products.${product.id}.name`, { defaultValue: product.name }),
                        description: t(`catalog.products.${product.id}.description`, { defaultValue: product.description }),
                      }}
                      labels={{
                        addToCart: t("productsPage.addToCart"),
                        imageUnavailable: t("productsPage.imageUnavailable"),
                        addFavorite: (name) => t("productsPage.addFavorite", { name }),
                        removeFavorite: (name) => t("productsPage.removeFavorite", { name }),
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-pink-100 bg-white px-5 py-12 text-center">
                  <h3 className="font-bold text-gray-800">{t("productsPage.emptyTitle")}</h3>
                  <p className="mt-2 text-sm text-gray-500">{t("productsPage.emptyMessage")}</p>
                  <button type="button" onClick={clearFilters} className="mt-4 rounded-full bg-pink-500 px-5 py-2 text-sm font-semibold text-white hover:bg-pink-600">{t("productsPage.resetFilters")}</button>
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}

export default Products;
