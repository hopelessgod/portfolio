import type { ReactNode } from 'react'

import type { TechGroup } from '@/content/technologies'

import { patternId } from './lithology'

/*
 * Lithology fills, after the conventions of well-log legends: brick for
 * limestone, dots for sandstone, dashes for shale and so on. Each stack group
 * borrows one, so a glance at the log tells what a project was made of.
 */
const PATTERNS: Record<TechGroup, { size: number; body: ReactNode }> = {
  core: {
    size: 12,
    body: (
      <path d="M0 .5h12M0 6.5h12M3.5 .5v6M9.5 6.5v6" stroke="var(--color-link)" strokeWidth="1" />
    ),
  },
  ui: {
    size: 8,
    body: (
      <>
        <circle cx="2" cy="2" r="1.1" fill="var(--color-link)" />
        <circle cx="6" cy="6" r="1.1" fill="var(--color-link)" />
      </>
    ),
  },
  data: {
    size: 8,
    body: (
      <path d="M-2 10L10 -2M-2 2L2 -2M6 10L10 6" stroke="var(--color-accent)" strokeWidth="1.2" />
    ),
  },
  realtime: {
    size: 12,
    body: (
      <path
        d="M0 4q3-3 6 0t6 0M0 10q3-3 6 0t6 0"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="1"
      />
    ),
  },
  quality: {
    size: 8,
    body: <path d="M0 0L8 8M8 0L0 8" stroke="var(--color-text-muted)" strokeWidth="0.9" />,
  },
  delivery: {
    size: 12,
    body: <path d="M1 3h5M7 9h4" stroke="var(--color-text)" strokeWidth="1.1" />,
  },
  other: {
    size: 10,
    body: <circle cx="5" cy="5" r="0.9" fill="var(--color-text-muted)" />,
  },
}

/** Rendered once at the app root; swatches reference the patterns by id. */
export function LithologyPatterns() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
      <defs>
        {(Object.keys(PATTERNS) as TechGroup[]).map((group) => {
          const { size, body } = PATTERNS[group]
          return (
            <pattern
              key={group}
              id={patternId(group)}
              width={size}
              height={size}
              patternUnits="userSpaceOnUse"
            >
              {body}
            </pattern>
          )
        })}
      </defs>
    </svg>
  )
}

interface SwatchProps {
  readonly group: TechGroup
  readonly className?: string | undefined
}

export function LithologySwatch({ group, className }: SwatchProps) {
  return (
    <svg className={className} aria-hidden="true" focusable="false">
      <rect width="100%" height="100%" fill={`url(#${patternId(group)})`} />
    </svg>
  )
}
