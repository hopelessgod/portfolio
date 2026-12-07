import { describe, expect, it } from 'vitest'

import { buildCurvePath, createRandom, sampleReadings } from './curve'

const anchors = [
  { y: 100, value: 0.2 },
  { y: 400, value: 0.9 },
]
const options = { width: 300, height: 600, seed: 7 }

describe('curve', () => {
  it('is deterministic for a seed', () => {
    expect(buildCurvePath(anchors, options)).toBe(buildCurvePath(anchors, options))
    expect(buildCurvePath(anchors, options)).not.toBe(
      buildCurvePath(anchors, { ...options, seed: 8 }),
    )
  })

  it('runs from the top to the bottom of the track', () => {
    const readings = sampleReadings(anchors, options)
    expect(readings[0]?.y).toBe(0)
    expect(readings.at(-1)?.y).toBe(600)
    expect(readings.every((r, i, all) => i === 0 || r.y >= all[i - 1]!.y)).toBe(true)
  })

  it('passes exactly through every anchor', () => {
    const readings = sampleReadings(anchors, options)
    for (const anchor of anchors) expect(readings).toContainEqual(anchor)
  })

  it('keeps every reading inside the track', () => {
    const readings = sampleReadings(anchors, { ...options, jitter: 0.5 })
    expect(readings.every((r) => r.value >= 0 && r.value <= 1)).toBe(true)
  })

  it('returns an empty path without anchors', () => {
    expect(buildCurvePath([], options)).toBe('')
  })

  it('produces values in [0, 1)', () => {
    const random = createRandom(1)
    for (let i = 0; i < 100; i += 1) {
      const value = random()
      expect(value).toBeGreaterThanOrEqual(0)
      expect(value).toBeLessThan(1)
    }
  })
})
