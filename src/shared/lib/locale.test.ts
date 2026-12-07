import { describe, expect, it } from 'vitest'

import { detectLocale, isLocale } from './locale'

describe('locale', () => {
  it('recognises supported locales only', () => {
    expect(isLocale('ru')).toBe(true)
    expect(isLocale('de')).toBe(false)
    expect(isLocale(undefined)).toBe(false)
  })

  it('picks the first supported browser language', () => {
    expect(detectLocale(['de-DE', 'en-GB', 'ru'])).toBe('en')
    expect(detectLocale(['ru-RU'])).toBe('ru')
  })

  it('falls back to Russian', () => {
    expect(detectLocale(['fr'])).toBe('ru')
    expect(detectLocale([])).toBe('ru')
  })
})
