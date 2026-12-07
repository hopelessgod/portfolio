import type { Project } from '@/content/projects'
import { dominantGroup, patternId } from '@/features/lithology'
import { yearOf } from '@/shared/lib/period'

import styles from './WellLog.module.css'
import type { IntervalLayout } from './useIntervalLayout'

interface DepthColumnProps {
  readonly projects: readonly Project[]
  readonly layout: IntervalLayout
  readonly height: number
}

/** Depth scale: the start year of every interval plus its lithology fill. */
export function DepthColumn({ projects, layout, height }: DepthColumnProps) {
  return (
    <div className={styles.depth} aria-hidden="true">
      <svg className={styles.lithologyStrip} width="100%" height={height}>
        {projects.map((project) => {
          const box = layout.get(project.id)
          const group = dominantGroup(project.stack)
          if (!box || !group) return null
          return (
            <rect
              key={project.id}
              x="0"
              y={box.top}
              width="100%"
              height={box.height}
              fill={`url(#${patternId(group)})`}
            />
          )
        })}
      </svg>
      {projects.map((project) => {
        const box = layout.get(project.id)
        if (!box) return null
        return (
          <span key={project.id} className={styles.depthTick} style={{ top: box.top }}>
            {project.period ? yearOf(project.period.start) : '—'}
          </span>
        )
      })}
    </div>
  )
}
