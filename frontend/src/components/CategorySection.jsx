import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import cakesImage from "../assets/image/catagory-img/cakes.jpg";
import cookiesImage from "../assets/image/catagory-img/cookies.jpg";
import candyImage from "../assets/image/catagory-img/candy.jpg";
import chocolateImage from "../assets/image/catagory-img/chocolat.jpg";

const categories = [
  { key: "cakes", category: "Cakes", image: cakesImage },
  { key: "cookies", category: "Cookies", image: cookiesImage },
  { key: "candy", category: "Candy", image: candyImage },
  { key: "chocolate", category: "Chocolate", image: chocolateImage },
];

function CategorySection() {
  const { t } = useTranslation();

  return (
    <section className="bg-white px-4 py-12 sm:px-8 sm:py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center sm:mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-pink-500 sm:text-sm">{t("home.categories.eyebrow")}</p>
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-[#25191d] sm:text-4xl lg:text-5xl">{t("home.categories.titleLine1")} <span className="text-pink-500">{t("home.categories.titleLine2")}</span></h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">{t("home.categories.description")}</p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/products?category=${category.category}`}
              className="group overflow-hidden rounded-2xl border border-pink-100 bg-[#fffafc] transition duration-300 hover:-translate-y-0.5 hover:border-pink-200 hover:shadow-[0_8px_22px_rgba(236,72,153,0.1)]"
            >
              <div className="relative h-52 overflow-hidden bg-pink-50 sm:h-48 md:h-52 lg:h-44 xl:h-48">
                <img src={category.image} alt={t(`home.categories.items.${category.key}.name`)} loading="lazy" className="h-full w-full object-cover" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-70" />
              </div>

              <div className="px-4 py-5 text-center sm:px-5">
                <h3 className="text-lg font-bold text-[#25191d] transition-colors duration-300 group-hover:text-pink-500 sm:text-xl">{t(`home.categories.items.${category.key}.name`)}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-gray-500">{t(`home.categories.items.${category.key}.description`)}</p>
                <span className="mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-pink-500 text-white transition duration-300 group-hover:scale-110 group-hover:bg-pink-600">
                  <ArrowRight size={17} aria-hidden="true" className="rtl:rotate-180" />
                  <span className="sr-only">{t("home.categories.explore", { category: t(`home.categories.items.${category.key}.name`) })}</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategorySection;
