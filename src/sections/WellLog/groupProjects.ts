import type { Project, ProjectKind } from '@/content/projects'
import { compareByRecency } from '@/shared/lib/period'

export interface ProjectGroup {
  readonly kind: ProjectKind
  readonly projects: readonly Project[]
}

const GROUP_ORDER: readonly ProjectKind[] = ['work', 'personal']

/**
 * Commercial work first, then personal projects. Inside a group the most
 * recent work sits at the top; undated entries sink to the bottom.
 */
export function groupProjects(projects: readonly Project[]): ProjectGroup[] {
  return GROUP_ORDER.map((kind) => ({
    kind,
    projects: projects
      .filter((project) => project.kind === kind)
      .toSorted((a, b) => {
        if (a.period === null) return b.period === null ? 0 : 1
        if (b.period === null) return -1
        return compareByRecency(a.period, b.period)
      }),
  })).filter((group) => group.projects.length > 0)
}
