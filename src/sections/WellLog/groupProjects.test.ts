import { describe, expect, it } from 'vitest'

import { PROJECTS } from '@/content/projects'

import { groupProjects } from './groupProjects'

describe('groupProjects', () => {
  const groups = groupProjects(PROJECTS)

  it('puts commercial work before personal projects', () => {
    expect(groups.map((group) => group.kind)).toEqual(['work', 'personal'])
  })

  it('keeps every project exactly once', () => {
    const ids = groups.flatMap((group) => group.projects.map((project) => project.id))
    expect(ids.toSorted()).toEqual(PROJECTS.map((project) => project.id).toSorted())
  })

  it('sinks undated projects to the bottom of their group', () => {
    for (const group of groups) {
      const firstUndated = group.projects.findIndex((project) => project.period === null)
      if (firstUndated === -1) continue
      expect(group.projects.slice(firstUndated).every((project) => project.period === null)).toBe(
        true,
      )
    }
  })
})
