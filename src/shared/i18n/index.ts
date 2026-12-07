import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import { DEFAULT_LOCALE, detectLocale, isLocale, type Locale } from '@/shared/lib/locale'

import { en } from './en'
import { ru } from './ru'

export const resources = {
  ru: { translation: ru },
  en: { translation: en },
} as const

const STORAGE_KEY = 'locale'

function initialLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (isLocale(stored)) return stored
  } catch {
    // Storage unavailable: fall back to browser preferences.
  }
  return typeof navigator === 'undefined' ? DEFAULT_LOCALE : detectLocale(navigator.languages)
}

function syncDocument(locale: Locale): void {
  document.documentElement.lang = locale
  document.title = i18n.t('meta.title')
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', i18n.t('meta.description'))
}

export function setLocale(locale: Locale): void {
  void i18n.changeLanguage(locale)
  try {
    localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    // Not persisted; the change still applies for this visit.
  }
}

void i18n.use(initReactI18next).init({
  resources,
  lng: initialLocale(),
  fallbackLng: DEFAULT_LOCALE,
  supportedLngs: ['ru', 'en'],
  interpolation: { escapeValue: false },
  returnNull: false,
})

i18n.on('languageChanged', (lng) => {
  if (isLocale(lng)) syncDocument(lng)
})
syncDocument(isLocale(i18n.language) ? i18n.language : DEFAULT_LOCALE)

export { i18n }
