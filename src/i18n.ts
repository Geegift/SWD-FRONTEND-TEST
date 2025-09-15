"use client";

import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "../src/public/locales/en/common.json";
import th from "../src/public/locales/th/common.json";

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      en: { common: en },
      th: { common: th },
    },
    lng: "en",
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });
}

export default i18n;
