import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ChevronDown, Clock3, FileText, Mail, MapPin, MessageSquare, Phone, Send, UserRound } from "lucide-react";

import Footer from "../components/Footer";
import contactImage from "../assets/image/about/Strawberry Cake and Cupcake Delight.png";

const contactDetails = [
  {
    icon: MapPin,
    labelKey: "location",
    value: "Herat, Afghanistan",
  },
  {
    icon: Phone,
    labelKey: "phone",
    value: "+93 794490787",
    href: "tel:+93794490787",
  },
  {
    icon: Mail,
    labelKey: "email",
    value: "info@shakhenabat.com",
    href: "mailto:info@shakhenabat.com",
  },
  {
    icon: Clock3,
    labelKey: "openingHours",
    valueKey: "openingHoursValue",
  },
];

const frequentlyAskedQuestions = [
  {
    key: "placeOrder",
  },
  {
    key: "delivery",
  },
  {
    key: "contact",
  },
  {
    key: "openingHours",
  },
];

function Contact() {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="bg-white">
      <main className="overflow-x-hidden">
        <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
          <div className="mx-auto grid min-w-0 max-w-7xl overflow-hidden rounded-2xl border border-pink-100 bg-gradient-to-br from-[#fff7fa] via-[#ffeaf2] to-[#ffd1e3] shadow-[0_14px_34px_rgba(236,72,153,0.1)] lg:min-h-[500px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:rounded-3xl">
            <div className="min-w-0 px-2 py-10 text-center sm:px-8 sm:py-16 lg:px-14 lg:text-start">
              <div className="mb-5 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-pink-500 sm:tracking-[0.3em] lg:justify-start">
                <span className="h-px w-5 bg-pink-500" aria-hidden="true" />
                {t("contact.hero.eyebrow")}
                <span className="h-px w-5 bg-pink-500" aria-hidden="true" />
              </div>

              <h1 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-[#25191d] sm:text-5xl lg:text-6xl">
                {t("contact.hero.titleLine1")}
                <span className="mt-2 block text-pink-500">{t("contact.hero.titleLine2")}</span>
              </h1>

              <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-gray-600 sm:text-base lg:mx-0">
                {t("contact.hero.description")}
              </p>

              <div className="mt-7 inline-flex items-center gap-3 rounded-full border border-pink-200 bg-white/70 px-5 py-3 text-sm font-semibold text-pink-600 shadow-sm">
                <Mail size={18} aria-hidden="true" />
                {t("contact.hero.helpMessage")}
              </div>
            </div>

            <div className="flex min-w-0 min-h-[240px] items-center justify-center px-5 pb-8 sm:min-h-[360px] sm:px-10 sm:pb-10 lg:min-h-[500px] lg:px-4 lg:pb-0">
              <img
                src={contactImage}
                alt={t("contact.hero.imageAlt")}
                className="h-auto max-h-[270px] w-full max-w-full object-contain drop-shadow-xl sm:max-h-[390px] lg:max-h-[450px]"
              />
            </div>
          </div>
        </section>

        <section className="bg-[#fff9fb] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-pink-500 sm:text-sm">{t("contact.information.eyebrow")}</p>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#25191d] sm:text-4xl">{t("contact.information.title")}</h2>
              <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">{t("contact.information.description")}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;
                const content = (
                  <>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-pink-100 text-pink-500">
                      <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-sm font-bold uppercase tracking-[0.12em] text-[#25191d]">{t(`contact.information.details.${detail.labelKey}`)}</h3>
                    <p className="mt-2 break-words text-sm leading-6 text-gray-600">{detail.valueKey ? t(`contact.information.details.${detail.valueKey}`) : detail.value}</p>
                  </>
                );

                return detail.href ? (
                  <a key={detail.labelKey} href={detail.href} className="rounded-2xl border border-pink-100 bg-white p-5 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-pink-200 hover:shadow-[0_12px_28px_rgba(236,72,153,0.12)]">
                    {content}
                  </a>
                ) : (
                  <div key={detail.labelKey} className="rounded-2xl border border-pink-100 bg-white p-5 text-center shadow-sm">
                    {content}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-4xl rounded-3xl border border-pink-100 bg-gradient-to-br from-[#fff7fa] via-[#fff0f5] to-[#ffe0ed] p-6 shadow-[0_14px_34px_rgba(236,72,153,0.12)] sm:p-8 lg:p-12">
            <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-pink-500 sm:text-sm">{t("contact.form.eyebrow")}</p>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#25191d] sm:text-4xl">{t("contact.form.title")}</h2>
              <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">{t("contact.form.description")}</p>
            </div>

            <form onSubmit={(event) => event.preventDefault()} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="full-name" className="text-sm font-semibold text-[#25191d]">{t("contact.form.fullName")}</label>
                  <div className="relative mt-2">
                    <UserRound className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-pink-400" size={18} aria-hidden="true" />
                    <input id="full-name" name="fullName" type="text" autoComplete="name" required placeholder={t("contact.form.fullNamePlaceholder")} className="w-full rounded-xl border border-pink-100 bg-white/80 py-3 ps-11 pe-4 text-sm text-[#25191d] outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:bg-white focus:ring-4 focus:ring-pink-100" />
                  </div>
                </div>

                <div>
                  <label htmlFor="email-address" className="text-sm font-semibold text-[#25191d]">{t("contact.form.email")}</label>
                  <div className="relative mt-2">
                    <Mail className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-pink-400" size={18} aria-hidden="true" />
                    <input id="email-address" name="email" type="email" autoComplete="email" required placeholder={t("contact.form.emailPlaceholder")} className="w-full rounded-xl border border-pink-100 bg-white/80 py-3 ps-11 pe-4 text-sm text-[#25191d] outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:bg-white focus:ring-4 focus:ring-pink-100" />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="text-sm font-semibold text-[#25191d]">{t("contact.form.subject")}</label>
                <div className="relative mt-2">
                  <FileText className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-pink-400" size={18} aria-hidden="true" />
                  <input id="subject" name="subject" type="text" required placeholder={t("contact.form.subjectPlaceholder")} className="w-full rounded-xl border border-pink-100 bg-white/80 py-3 ps-11 pe-4 text-sm text-[#25191d] outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:bg-white focus:ring-4 focus:ring-pink-100" />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="text-sm font-semibold text-[#25191d]">{t("contact.form.message")}</label>
                <div className="relative mt-2">
                  <MessageSquare className="pointer-events-none absolute start-4 top-4 text-pink-400" size={18} aria-hidden="true" />
                  <textarea id="message" name="message" rows="6" required placeholder={t("contact.form.messagePlaceholder")} className="w-full resize-y rounded-xl border border-pink-100 bg-white/80 py-3 ps-11 pe-4 text-sm leading-6 text-[#25191d] outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:bg-white focus:ring-4 focus:ring-pink-100" />
                </div>
              </div>

              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-pink-500 px-6 py-3.5 text-sm font-bold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-pink-600 hover:shadow-lg sm:w-auto">
                {t("contact.form.submit")}
                <Send size={17} aria-hidden="true" />
              </button>
            </form>
          </div>
        </section>

        <section className="bg-[#fff9fb] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-4xl">
            <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-pink-500 sm:text-sm">{t("contact.faq.eyebrow")}</p>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#25191d] sm:text-4xl">{t("contact.faq.title")}</h2>
              <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">{t("contact.faq.description")}</p>
            </div>

            <div className="space-y-3">
              {frequentlyAskedQuestions.map((faq, index) => {
                const isOpen = openFaq === index;
                const answerId = `faq-answer-${index}`;
                const question = t(`contact.faq.items.${faq.key}.question`);

                return (
                  <div key={faq.key} className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-bold text-[#25191d] transition hover:bg-pink-50 sm:px-6 sm:py-5 sm:text-base"
                    >
                      <span>{question}</span>
                      <ChevronDown size={20} aria-hidden="true" className={`shrink-0 text-pink-500 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                    </button>

                    {isOpen && (
                      <div id={answerId} className="border-t border-pink-100 bg-[#fffafc] px-5 py-4 text-sm leading-7 text-gray-600 sm:px-6">
                        {t(`contact.faq.items.${faq.key}.answer`)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Contact;
