export interface CurveAnchor {
  /** Vertical position in px from the top of the track area. */
  readonly y: number
  /** Normalised reading, 0 (left edge of the track) to 1 (right edge). */
  readonly value: number
}

interface CurveOptions {
  readonly width: number
  readonly height: number
  /** Deterministic seed so the curve is stable between renders. */
  readonly seed: number
  /** Horizontal padding inside the track, px. */
  readonly inset?: number
  /** Intermediate readings between anchors, to give the log its texture. */
  readonly samplesPerSegment?: number
  /** Noise amplitude as a share of the usable width. */
  readonly jitter?: number
}

/** mulberry32: tiny seeded PRNG, good enough for visual noise. */
export function createRandom(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

/** Expands anchors into a dense, slightly noisy sequence of readings. */
export function sampleReadings(
  anchors: readonly CurveAnchor[],
  options: CurveOptions,
): CurveAnchor[] {
  const { height, seed, samplesPerSegment = 6, jitter = 0.07 } = options
  if (anchors.length === 0) return []

  const random = createRandom(seed)
  const first = anchors[0]!
  const last = anchors[anchors.length - 1]!
  const points: CurveAnchor[] = [{ y: 0, value: first.value }]

  anchors.forEach((anchor, index) => {
    points.push(anchor)
    const next = anchors[index + 1]
    if (!next) return
    for (let step = 1; step < samplesPerSegment; step += 1) {
      const t = step / samplesPerSegment
      const eased = t * t * (3 - 2 * t)
      const base = anchor.value + (next.value - anchor.value) * eased
      points.push({
        y: anchor.y + (next.y - anchor.y) * t,
        value: clamp(base + (random() - 0.5) * 2 * jitter, 0.02, 0.98),
      })
    }
  })

  points.push({ y: height, value: last.value })
  return points.sort((a, b) => a.y - b.y)
}

/**
 * Builds a smooth SVG path through the readings (Catmull-Rom → cubic Bézier),
 * running top to bottom the way a log is recorded.
 */
export function buildCurvePath(anchors: readonly CurveAnchor[], options: CurveOptions): string {
  const { width, inset = 10 } = options
  const usable = Math.max(0, width - inset * 2)
  const points = sampleReadings(anchors, options).map((reading) => ({
    x: inset + reading.value * usable,
    y: reading.y,
  }))
  if (points.length < 2) return ''

  const format = (n: number) => Math.round(n * 10) / 10
  let path = `M${format(points[0]!.x)} ${format(points[0]!.y)}`
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i]!
    const p1 = points[i]!
    const p2 = points[i + 1]!
    const p3 = points[i + 2] ?? p2
    const c1x = p1.x + (p2.x - p0.x) / 6
    const c1y = p1.y + (p2.y - p0.y) / 6
    const c2x = p2.x - (p3.x - p1.x) / 6
    const c2y = p2.y - (p3.y - p1.y) / 6
    path += ` C${format(c1x)} ${format(c1y)} ${format(c2x)} ${format(c2y)} ${format(p2.x)} ${format(p2.y)}`
  }
  return path
}
