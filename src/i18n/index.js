import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../locales/en.json';
import hi from '../locales/hi.json';

const savedLang = (() => {
  try {
    return localStorage.getItem('jd_bazar_lang') || 'hi';
  } catch {
    return 'hi';
  }
})();

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      hi: { translation: hi }
    },
    lng: savedLang,
    fallbackLng: 'hi',
    interpolation: {
      escapeValue: false
    }
  });

export const changeLanguage = (lang) => {
  try {
    localStorage.setItem('jd_bazar_lang', lang);
  } catch (e) {
    console.error(e);
  }
  i18n.changeLanguage(lang);
};

export default i18n;
