import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import ProductCard from "../components/ProductCard";
import { useFavorites } from "../context/FavoritesContext";
import products from "../data/products";

function Favorites() {
  const { t } = useTranslation();
  const { favoriteIds } = useFavorites();
  const favoriteProducts = products.filter((product) =>
    favoriteIds.includes(product.id)
  );

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fff8fa] px-3 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center sm:mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-pink-500 sm:text-sm">
            {t("favorites.eyebrow")}
          </p>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#25191d] sm:text-4xl">
            {t("favorites.titlePrefix")}<span className="text-pink-500">{t("favorites.titleAccent")}</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
            {t("favorites.description")}
          </p>
        </div>

        {favoriteProducts.length > 0 ? (
          <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {favoriteProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                localizedContent={{
                  name: t(`catalog.products.${product.id}.name`, {
                    defaultValue: product.name,
                  }),
                  description: t(`catalog.products.${product.id}.description`, {
                    defaultValue: product.description,
                  }),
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
          <section className="rounded-2xl border border-pink-100 bg-white px-4 py-12 text-center shadow-sm sm:px-8 sm:py-16">
            <h2 className="text-2xl font-extrabold text-[#25191d] sm:text-3xl">
              {t("favorites.emptyTitle")}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-600 sm:text-base">
              {t("favorites.emptyMessage")}
            </p>
            <Link
              to="/products"
              className="mt-7 inline-flex rounded-full bg-pink-500 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-pink-600 hover:shadow-lg"
            >
              {t("favorites.exploreProducts")}
            </Link>
          </section>
        )}
      </div>
    </main>
  );
}

export default Favorites;
