import { useCallback, useSyncExternalStore } from 'react'

const CHANGE_EVENT = 'app:searchparams'

function subscribe(onChange: () => void): () => void {
  window.addEventListener('popstate', onChange)
  window.addEventListener(CHANGE_EVENT, onChange)
  return () => {
    window.removeEventListener('popstate', onChange)
    window.removeEventListener(CHANGE_EVENT, onChange)
  }
}

export function readSearchParam(key: string): string | null {
  return new URLSearchParams(window.location.search).get(key)
}

export function writeSearchParam(key: string, value: string | null): void {
  const url = new URL(window.location.href)
  if (value === null) url.searchParams.delete(key)
  else url.searchParams.set(key, value)
  if (url.href === window.location.href) return
  window.history.replaceState(window.history.state, '', url)
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

/**
 * State stored in the URL query string, so filters and open panels
 * survive reloads and can be shared as links.
 */
export function useSearchParam(key: string): [string | null, (value: string | null) => void] {
  const value = useSyncExternalStore(
    subscribe,
    () => readSearchParam(key),
    () => null,
  )
  const setValue = useCallback((next: string | null) => writeSearchParam(key, next), [key])
  return [value, setValue]
}
