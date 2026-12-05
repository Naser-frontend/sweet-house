import { Award, Heart, Leaf } from "lucide-react";
import { useTranslation } from "react-i18next";

const features = [
  {
    key: "fresh",
    icon: Leaf,
  },
  {
    key: "quality",
    icon: Award,
  },
  {
    key: "care",
    icon: Heart,
  },
];

function WhyChooseUs() {
  const { t } = useTranslation();

  return (
    <section className="bg-[#fff8fa] px-4 py-12 sm:px-8 sm:py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center sm:mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#25191d] sm:text-4xl">
            {t("home.whyChoose.titleLine1")} <span className="text-pink-500">{t("home.whyChoose.titleLine2")}</span>
          </h2>
          <p className="mt-2 text-sm text-gray-600 sm:text-base">
            {t("home.whyChoose.description")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-0 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className={`flex flex-col items-center px-4 text-center sm:px-8 lg:px-12 ${
                  index > 0
                    ? "border-t border-pink-200 pt-8 sm:pt-8 md:border-l md:border-t-0 md:pt-0"
                    : ""
                }`}
              >
                <Icon
                  size={44}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="text-pink-500"
                />
                <h3 className="mt-5 text-lg font-bold text-[#25191d] sm:text-xl">
                  {t(`home.whyChoose.items.${feature.key}.title`)}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
                  {t(`home.whyChoose.items.${feature.key}.description`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
