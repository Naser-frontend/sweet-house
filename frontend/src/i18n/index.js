import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.js";
import fa from "./locales/fa.js";

export const supportedLanguages = ["fa", "en"];
export const LANGUAGE_STORAGE_KEY = "shakh-e-nabat-language";

export const getLanguageDirection = (language) =>
  language === "fa" ? "rtl" : "ltr";

const savedLanguage =
  typeof window !== "undefined"
    ? window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
    : null;

i18n.use(initReactI18next).init({
  resources: {
    fa: { translation: fa },
    en: { translation: en },
  },
  lng: supportedLanguages.includes(savedLanguage) ? savedLanguage : "fa",
  fallbackLng: "en",
  supportedLngs: supportedLanguages,
  interpolation: {
    escapeValue: false,
  },
});

function updateDocumentLanguage(language) {
  if (typeof document === "undefined") return;

  const normalizedLanguage = language?.split("-")[0] || "fa";
  document.documentElement.lang = normalizedLanguage;
  document.documentElement.dir = getLanguageDirection(normalizedLanguage);
}

i18n.on("languageChanged", updateDocumentLanguage);
updateDocumentLanguage(i18n.resolvedLanguage || i18n.language);

export default i18n;
