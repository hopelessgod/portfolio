import { useLayoutEffect, useState, type RefObject } from 'react'

import type { Size } from '@/shared/lib/useElementSize'

export interface IntervalBox {
  readonly top: number
  readonly height: number
}

export type IntervalLayout = ReadonlyMap<string, IntervalBox>

/**
 * Measures where each interval sits inside the track column, so the depth
 * labels and curves line up with the real (responsive) layout.
 * Re-measures whenever the column is resized, which also covers an interval
 * opening or closing.
 */
export function useIntervalLayout(
  containerRef: RefObject<HTMLElement | null>,
  ids: readonly string[],
  size: Size,
): IntervalLayout {
  const [layout, setLayout] = useState<IntervalLayout>(new Map())

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container || size.height === 0) return
    const origin = container.getBoundingClientRect().top
    const next = new Map<string, IntervalBox>()
    for (const id of ids) {
      const element = document.getElementById(id)
      if (!element) continue
      const box = element.getBoundingClientRect()
      next.set(id, { top: box.top - origin, height: box.height })
    }
    setLayout(next)
  }, [containerRef, ids, size])

  return layout
}
