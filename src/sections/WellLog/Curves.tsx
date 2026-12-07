import { m, useReducedMotion, useTransform, type MotionValue } from 'motion/react'
import { useMemo } from 'react'

import { TRACKS, type Project, type TrackId } from '@/content/projects'
import type { Size } from '@/shared/lib/useElementSize'

import { buildCurvePath } from './curve'
import styles from './WellLog.module.css'
import type { IntervalLayout } from './useIntervalLayout'

const TRACK_SEED: Record<TrackId, number> = { interface: 11, data: 29, quality: 47 }

interface CurvesProps {
  readonly projects: readonly Project[]
  readonly layout: IntervalLayout
  readonly size: Size
  /** 0–1: how far the log has been "recorded" by scrolling. */
  readonly progress: MotionValue<number>
}

export function Curves({ projects, layout, size, progress }: CurvesProps) {
  const reduceMotion = useReducedMotion()
  const cursorY = useTransform(progress, (value) => value * size.height)
  const trackWidth = size.width / TRACKS.length

  const paths = useMemo(() => {
    if (size.width === 0 || layout.size === 0) return []
    return TRACKS.map((track) => {
      const anchors = projects.flatMap((project) => {
        const box = layout.get(project.id)
        return box ? [{ y: box.top + box.height / 2, value: project.profile[track] }] : []
      })
      return {
        track,
        d: buildCurvePath(anchors, {
          width: trackWidth,
          height: size.height,
          seed: TRACK_SEED[track],
        }),
      }
    })
  }, [projects, layout, size, trackWidth])

  return (
    <>
      <svg
        className={styles.curves}
        width={size.width}
        height={size.height}
        viewBox={`0 0 ${size.width} ${size.height}`}
        aria-hidden="true"
        focusable="false"
      >
        {paths.map(({ track, d }, index) => (
          <g key={track} transform={`translate(${index * trackWidth} 0)`}>
            <path d={d} className={styles.curveShadow} />
            {reduceMotion ? (
              <path d={d} className={styles.curve} data-track={track} />
            ) : (
              <m.path
                d={d}
                className={styles.curve}
                data-track={track}
                style={{ pathLength: progress }}
              />
            )}
          </g>
        ))}
      </svg>
      {!reduceMotion && (
        <m.div className={styles.cursor} style={{ y: cursorY }} aria-hidden="true" />
      )}
    </>
  )
}
