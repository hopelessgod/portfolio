import type { Locale } from './locale'

/** Calendar month in `YYYY-MM` form, e.g. `2025-09`. */
export type YearMonth = `${number}-${number}${number}`

export interface Period {
  readonly start: YearMonth
  /** `null` means the work is ongoing. */
  readonly end: YearMonth | null
  /** Only the year is known: shown as `2026`, sorted as January of that year. */
  readonly precision?: 'year'
}

export function parseYearMonth(value: YearMonth): Date {
  const [year, month] = value.split('-').map(Number)
  if (year === undefined || month === undefined || Number.isNaN(year) || Number.isNaN(month)) {
    throw new Error(`Invalid YearMonth: ${value}`)
  }
  return new Date(Date.UTC(year, month - 1, 1))
}

const formatters = new Map<Locale, Intl.DateTimeFormat>()

function monthFormatter(locale: Locale): Intl.DateTimeFormat {
  let formatter = formatters.get(locale)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, {
      month: locale === 'ru' ? '2-digit' : 'short',
      year: 'numeric',
      timeZone: 'UTC',
    })
    formatters.set(locale, formatter)
  }
  return formatter
}

export function formatYearMonth(value: YearMonth, locale: Locale): string {
  return monthFormatter(locale).format(parseYearMonth(value))
}

export function formatPeriod(period: Period, locale: Locale, presentLabel: string): string {
  if (period.precision === 'year') return String(yearOf(period.start))
  const start = formatYearMonth(period.start, locale)
  const end = period.end === null ? presentLabel : formatYearMonth(period.end, locale)
  return start === end ? start : `${start} – ${end}`
}

/**
 * Sort key for depth: the latest start on top, so start years run down the
 * log in one direction. Equal starts put ongoing work first, then the later end.
 */
export function compareByRecency(a: Period, b: Period): number {
  const startDiff = parseYearMonth(b.start).getTime() - parseYearMonth(a.start).getTime()
  if (startDiff !== 0) return startDiff
  const endA = a.end === null ? Number.POSITIVE_INFINITY : parseYearMonth(a.end).getTime()
  const endB = b.end === null ? Number.POSITIVE_INFINITY : parseYearMonth(b.end).getTime()
  return endB - endA
}

export function yearOf(value: YearMonth): number {
  return parseYearMonth(value).getUTCFullYear()
}
