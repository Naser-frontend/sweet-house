import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import heroImage from "../assets/image/hero-cake.png";

function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="overflow-hidden bg-[#fff1f5]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 overflow-hidden sm:rounded-b-3xl md:min-h-[570px] md:grid-cols-2 md:items-stretch">
        <div className="relative z-10 flex flex-col justify-center px-4 py-12 text-center sm:px-10 sm:py-14 md:px-12 md:text-start lg:px-16">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-pink-600 sm:text-sm">
            {t("home.hero.eyebrow.fresh")} <span className="mx-2">&bull;</span> {t("home.hero.eyebrow.delicious")}
            <span className="mx-2">&bull;</span> {t("home.hero.eyebrow.always")}
          </p>

          <h1 className="font-lalezar text-4xl font-normal leading-[1.12] tracking-tight text-[#25191d] sm:text-5xl lg:text-6xl">
            {t("home.hero.titleLine1")}
            <span className="mt-1 block text-pink-500">
              {t("home.hero.titleLine2")} <span className="font-medium">&#9825;</span>
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-gray-700 sm:text-base sm:leading-7 md:mx-0">
            {t("home.hero.description")}
          </p>

          <Link
            to="/products"
            className="mt-7 inline-flex w-fit self-center items-center gap-2 rounded-full bg-pink-500 px-7 py-3 text-sm font-bold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-pink-600 hover:shadow-lg sm:px-8 sm:py-3.5 sm:text-base md:self-start"
          >
            {t("home.hero.shopNow")} <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <div className="relative h-64 overflow-hidden sm:h-[390px] md:h-auto md:min-h-[570px]">
          <img
            src={heroImage}
            alt={t("home.hero.imageAlt")}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full -translate-y-4 object-contain object-bottom sm:-translate-y-6 md:-translate-y-10"
          />
          <div className="absolute inset-y-0 start-0 w-12 bg-gradient-to-r from-[#fff1f5]/60 to-transparent md:w-20 rtl:bg-gradient-to-l" />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
