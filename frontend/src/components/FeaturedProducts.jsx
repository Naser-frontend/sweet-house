import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ProductCard from "./ProductCard";
import products, { featuredProductIds } from "../data/products";

function FeaturedProducts() {
  const { t } = useTranslation();

  const featuredProducts = products.filter((product) =>
    featuredProductIds.includes(product.id)
  );

  return (
    <section className="bg-white px-4 py-12 sm:px-8 sm:py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="relative mb-8 text-center sm:mb-10">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#25191d] sm:text-4xl">
              {t("home.featured.titleLine1")} <span className="text-pink-500">{t("home.featured.titleLine2")}</span>
            </h2>
            <p className="mt-2 text-sm text-gray-600 sm:text-base">
              {t("home.featured.description")}
            </p>
          </div>
          <Link to="/products" className="group mt-4 inline-flex w-fit items-center gap-2 text-sm font-bold text-pink-500 transition hover:text-pink-600 sm:absolute sm:bottom-0 sm:end-0 sm:mt-0">
            {t("home.featured.viewAll")}
            <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {featuredProducts.map((product) => {
            const productTranslationKey = `home.featured.products.${product.id}`;
            const displayName = t(`${productTranslationKey}.name`, { defaultValue: product.name });

            return (
              <ProductCard
                key={product.id}
                product={product}
                localizedContent={{
                  name: displayName,
                  description: t(`${productTranslationKey}.description`, { defaultValue: product.description }),
                }}
                labels={{
                  addToCart: t("home.featured.addToCart"),
                  imageUnavailable: t("home.featured.imageUnavailable"),
                  addFavorite: (name) => t("home.featured.addFavorite", { name }),
                  removeFavorite: (name) => t("home.featured.removeFavorite", { name }),
                }}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeaturedProducts;
