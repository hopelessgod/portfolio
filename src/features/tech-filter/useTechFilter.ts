import { useCallback } from 'react'

import type { Project } from '@/content/projects'
import { isTechId, type TechId } from '@/content/technologies'
import { useSearchParam } from '@/shared/lib/searchParams'

export interface TechFilter {
  readonly tech: TechId | null
  readonly setTech: (tech: TechId | null) => void
  /** Toggles: picking the active technology again clears the filter. */
  readonly toggleTech: (tech: TechId) => void
  readonly matches: (project: Project) => boolean
}

/** The technology filter lives in `?tech=` so a filtered log can be shared. */
export function useTechFilter(): TechFilter {
  const [raw, setRaw] = useSearchParam('tech')
  const tech = isTechId(raw) ? raw : null

  const setTech = useCallback((next: TechId | null) => setRaw(next), [setRaw])
  const toggleTech = useCallback(
    (next: TechId) => setRaw(next === tech ? null : next),
    [setRaw, tech],
  )
  const matches = useCallback(
    (project: Project) => tech === null || project.stack.includes(tech),
    [tech],
  )

  return { tech, setTech, toggleTech, matches }
}
