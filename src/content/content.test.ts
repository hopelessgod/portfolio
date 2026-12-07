import { describe, expect, it } from 'vitest'

import { en } from '@/shared/i18n/en'
import { ru } from '@/shared/i18n/ru'

import { EXPERIENCE } from './profile'
import { PROJECTS, TRACKS } from './projects'
import { isTechId } from './technologies'

async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

/** Guards the hand-written content against typos the type system cannot see. */
describe('content', () => {
  it('has unique, URL-safe project ids', () => {
    const ids = PROJECTS.map((project) => project.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/)
  })

  it.each(PROJECTS.map((project) => [project.id, project] as const))(
    '%s has the same number of highlights in both languages',
    (_id, project) => {
      expect(project.highlights.en.length).toBe(project.highlights.ru.length)
    },
  )

  it('keeps track readings between 0 and 1', () => {
    for (const project of PROJECTS) {
      for (const track of TRACKS) {
        expect(project.profile[track]).toBeGreaterThanOrEqual(0)
        expect(project.profile[track]).toBeLessThanOrEqual(1)
      }
    }
  })

  it.each(PROJECTS.map((project) => [project.id, project] as const))(
    '%s references only known technologies, without duplicates',
    (_id, project) => {
      expect(project.stack.every(isTechId)).toBe(true)
      expect(new Set(project.stack).size).toBe(project.stack.length)
    },
  )

  it('never names the current employer', async () => {
    // SHA-256 of 8-character fragments of the employer's names (Cyrillic and
    // Latin spellings), so this guard does not spell out what it protects.
    const forbidden = new Set([
      '43482d6275fb595d6865ad8f69abf3ef5877c044bebe00766455f2ef30aab8b9',
      '0379fc7b916163e60adbbc75912a2a5c36759be151c5dad6af524ec1b91f1373',
      '681db9e1f7115ef6115540d48a1ff78d962c3cc82ed19472a156328d8dfdb17c',
    ])
    const chars = [...JSON.stringify([PROJECTS, EXPERIENCE, ru, en]).toLowerCase()]
    const fragments = new Set(chars.slice(0, -7).map((_, i) => chars.slice(i, i + 8).join('')))
    const hashes = await Promise.all([...fragments].map(sha256))
    expect(hashes.filter((hash) => forbidden.has(hash))).toEqual([])
  })
})
