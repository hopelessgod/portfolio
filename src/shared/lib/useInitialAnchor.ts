import { useEffect } from 'react'

import { readSearchParam } from './searchParams'

/**
 * The page renders on the client, so the browser cannot jump to `#anchor`
 * or an open `?project=` by itself on load. Do it once after the first render.
 */
export function useInitialAnchor(): void {
  useEffect(() => {
    const target = window.location.hash.slice(1) || readSearchParam('project')
    if (!target) return
    const element = document.getElementById(decodeURIComponent(target))
    element?.scrollIntoView({ block: 'start' })
  }, [])
}
