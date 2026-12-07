import { describe, expect, it } from 'vitest'

import { compareByRecency, formatPeriod, parseYearMonth, yearOf, type Period } from './period'

describe('period', () => {
  it('parses YYYY-MM as the first day of the month in UTC', () => {
    expect(parseYearMonth('2025-09').toISOString()).toBe('2025-09-01T00:00:00.000Z')
    expect(yearOf('2023-06')).toBe(2023)
  })

  it('formats ongoing periods with the present label', () => {
    const period: Period = { start: '2025-09', end: null }
    expect(formatPeriod(period, 'en', 'now')).toBe('Sep 2025 – now')
  })

  it('shows only the year when the month is unknown', () => {
    const period: Period = { start: '2026-01', end: '2026-01', precision: 'year' }
    expect(formatPeriod(period, 'ru', 'н. в.')).toBe('2026')
    expect(formatPeriod(period, 'en', 'now')).toBe('2026')
  })

  it('collapses a single-month period', () => {
    expect(formatPeriod({ start: '2026-05', end: '2026-05' }, 'en', 'now')).toBe('May 2026')
  })

  it('sorts by latest start, ongoing work first on equal starts', () => {
    const periods: Period[] = [
      { start: '2023-06', end: '2023-09' },
      { start: '2025-05', end: null },
      { start: '2026-04', end: null },
      { start: '2025-01', end: '2025-04' },
      { start: '2026-11', end: '2026-11' },
      { start: '2025-05', end: '2025-08' },
    ]
    expect(periods.toSorted(compareByRecency)).toEqual([
      { start: '2026-11', end: '2026-11' },
      { start: '2026-04', end: null },
      { start: '2025-05', end: null },
      { start: '2025-05', end: '2025-08' },
      { start: '2025-01', end: '2025-04' },
      { start: '2023-06', end: '2023-09' },
    ])
  })
})

describe('period in Russian', () => {
  it('uses numeric months without the year suffix', () => {
    expect(formatPeriod({ start: '2025-05', end: null }, 'ru', 'н. в.')).toBe('05.2025 – н. в.')
  })
})
