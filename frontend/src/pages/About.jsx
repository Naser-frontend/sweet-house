import { BadgeCheck, Heart, Leaf, Sparkles, UserRound } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import Footer from "../components/Footer";
import aboutHero from "../assets/image/about/Strawberry Chocolate Drip Cake.png";
import storyImage from "../assets/image/products-image/cupcakes-pro.jpg";
import ctaImage from "../assets/image/about/Strawberry Cake and Cupcake Delight.png";

const values = [
  {
    key: "quality",
    icon: BadgeCheck,
  },
  {
    key: "freshness",
    icon: Leaf,
  },
  {
    key: "creativity",
    icon: Sparkles,
  },
  {
    key: "customerCare",
    icon: UserRound,
  },
];

function About() {
  const { t } = useTranslation();

  return (
    <div className="bg-white">
      <main className="overflow-x-hidden">
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
          <div className="mx-auto grid min-w-0 max-w-7xl overflow-hidden rounded-2xl border border-pink-100 bg-gradient-to-br from-[#fff7fa] via-[#ffeaf2] to-[#ffd1e3] shadow-[0_14px_34px_rgba(236,72,153,0.1)] lg:min-h-[520px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:rounded-3xl">
            <div className="order-2 min-w-0 px-2 py-10 text-center sm:px-8 lg:order-1 lg:px-14 lg:py-16 lg:text-start">
              <div className="mb-5 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-pink-500 sm:tracking-[0.3em] md:justify-start">
                <span className="h-px w-5 bg-pink-500" aria-hidden="true" />
                {t("about.hero.eyebrow")}
                <span className="h-px w-5 bg-pink-500" aria-hidden="true" />
              </div>
              <h1 className="font-lalezar text-3xl font-normal leading-[1.08] tracking-tight text-[#25191d] sm:text-5xl lg:text-6xl">
                {t("about.brandName")}
                <span className="mt-2 block text-pink-500">
                  {t("about.hero.title")} <Heart className="mb-1 inline-block" size={34} fill="currentColor" aria-hidden="true" />
                </span>
              </h1>
              <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-gray-600 sm:text-base lg:mx-0">
                {t("about.hero.description")}
              </p>
              <Link to="/products" className="mt-7 inline-flex items-center gap-3 rounded-full bg-pink-500 px-7 py-3.5 text-sm font-bold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-pink-600 hover:shadow-lg">
                {t("about.hero.button")} <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
            <div className="order-1 flex min-w-0 min-h-[250px] items-center justify-center px-4 pt-8 sm:min-h-[360px] sm:px-8 lg:order-2 lg:min-h-[520px] lg:px-2 lg:pt-0">
              <img src={aboutHero} alt={t("about.hero.imageAlt")} className="h-auto max-h-[280px] w-full max-w-full object-contain drop-shadow-xl sm:max-h-[430px] lg:max-h-[480px]" />
            </div>
          </div>
        </section>

        <section className="bg-[#fff9fb] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="mx-auto grid min-w-0 max-w-7xl items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <div className="overflow-hidden rounded-2xl border border-pink-100 bg-white p-2 shadow-[0_12px_30px_rgba(236,72,153,0.1)] sm:rounded-3xl">
              <img src={storyImage} alt={t("about.story.imageAlt")} className="h-56 w-full rounded-xl object-cover sm:h-72 md:h-80 lg:h-96 sm:rounded-2xl" />
            </div>
            <div className="min-w-0 lg:pe-8">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-pink-500">{t("about.story.eyebrow")}</p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#25191d] sm:text-4xl lg:text-5xl">{t("about.story.titleLine1")}<span className="block text-pink-500">{t("about.story.titleLine2")}</span></h2>
              <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base">{t("about.story.paragraph1")}</p>
              <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">{t("about.story.paragraph2")}</p>
              <Link to="/products" className="mt-6 inline-flex items-center gap-2 font-bold text-pink-600 transition hover:text-pink-700">{t("about.story.button")} <span aria-hidden="true">&rarr;</span></Link>
            </div>
          </div>
        </section>

        <section className="bg-[#fff8fa] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-pink-500 sm:text-sm">{t("about.values.eyebrow")}</p>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#25191d] sm:text-4xl">{t("about.values.titlePrefix")} <span className="text-pink-500">{t("about.values.titleAccent")}</span></h2>
              <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">{t("about.values.description")}</p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <article key={value.key} className="rounded-2xl border border-pink-100 bg-white p-6 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(236,72,153,0.12)]">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-pink-100 text-pink-500"><Icon size={27} strokeWidth={1.9} aria-hidden="true" /></div>
                    <h3 className="mt-5 text-lg font-bold text-[#25191d]">{t(`about.values.items.${value.key}.title`)}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{t(`about.values.items.${value.key}.description`)}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-3xl border border-pink-100 bg-gradient-to-br from-[#fff7fa] via-[#fff0f5] to-[#ffe0ed] p-6 shadow-[0_12px_32px_rgba(236,72,153,0.1)] sm:p-8 lg:p-12">
            <div className="max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-pink-500">{t("about.difference.eyebrow")}</p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#25191d] sm:text-4xl">{t("about.difference.title")}</h2>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">{t("about.difference.description")}</p>
            </div>
            <div className="mt-7 grid gap-3 text-sm font-semibold text-[#25191d] sm:grid-cols-2">
              <span className="rounded-xl border border-pink-100 bg-white/75 px-4 py-3.5 shadow-sm">{t("about.difference.points.recipes")}</span>
              <span className="rounded-xl border border-pink-100 bg-white/75 px-4 py-3.5 shadow-sm">{t("about.difference.points.care")}</span>
              <span className="rounded-xl border border-pink-100 bg-white/75 px-4 py-3.5 shadow-sm">{t("about.difference.points.celebrations")}</span>
              <span className="rounded-xl border border-pink-100 bg-white/75 px-4 py-3.5 shadow-sm">{t("about.difference.points.experience")}</span>
            </div>
          </div>
        </section>

        <section className="px-4 pb-8 sm:px-6 sm:pb-12 lg:px-8">
          <div className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl border border-pink-100 bg-gradient-to-br from-[#fff0f5] via-[#ffd9e8] to-[#ffb9d6] shadow-[0_14px_34px_rgba(236,72,153,0.12)] md:grid-cols-[1.05fr_0.95fr] md:items-center">
            <div className="p-7 sm:p-10 lg:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-pink-700">{t("about.cta.eyebrow")}</p>
              <h2 className="font-lalezar mt-3 max-w-xl text-3xl font-normal leading-tight tracking-tight text-[#25191d] sm:text-4xl lg:text-[2.65rem]">{t("about.cta.title")}</h2>
              <p className="mt-3 max-w-md text-sm leading-6 text-[#5c3948] sm:text-base">{t("about.cta.description")}</p>
              <Link to="/products" className="mt-6 inline-flex items-center gap-2 rounded-full bg-pink-500 px-6 py-3 text-sm font-bold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-pink-600 hover:shadow-lg">{t("about.cta.button")} <span aria-hidden="true">&rarr;</span></Link>
            </div>
            <div className="flex items-end justify-center px-6 pt-2 md:h-full md:px-4 md:pt-0"><img src={ctaImage} alt={t("about.cta.imageAlt")} className="h-auto max-h-56 w-full max-w-full object-contain sm:max-h-64 lg:max-h-72" /></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default About;
