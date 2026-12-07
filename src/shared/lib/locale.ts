export const LOCALES = ['ru', 'en'] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'ru'

/** A value authored once per supported locale. */
export type Localized<T = string> = Readonly<Record<Locale, T>>

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
}

export function pickLocalized<T>(value: Localized<T>, locale: Locale): T {
  return value[locale]
}

/**
 * Picks the first supported locale from the browser preferences,
 * e.g. `['en-GB', 'ru']` → `'en'`.
 */
export function detectLocale(preferred: readonly string[]): Locale {
  for (const tag of preferred) {
    const base = tag.toLowerCase().split('-')[0]
    if (isLocale(base)) return base
  }
  return DEFAULT_LOCALE
}
