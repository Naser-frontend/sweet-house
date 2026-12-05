import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.js";
import fa from "./locales/fa.js";

export const supportedLanguages = ["fa", "en"];

export const getLanguageDirection = (language) =>
  language === "fa" ? "rtl" : "ltr";

i18n.use(initReactI18next).init({
  resources: {
    fa: { translation: fa },
    en: { translation: en },
  },
  lng: "fa",
  fallbackLng: "en",
  supportedLngs: supportedLanguages,
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
