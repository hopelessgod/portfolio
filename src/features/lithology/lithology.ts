import { TECHNOLOGIES, type TechGroup, type TechId } from '@/content/technologies'

/** The group with the most technologies in a stack; ties go to the earlier group. */
export function dominantGroup(stack: readonly TechId[]): TechGroup | null {
  const counts = new Map<TechGroup, number>()
  for (const id of stack) {
    const group = TECHNOLOGIES[id].group
    if (group === 'core') continue
    counts.set(group, (counts.get(group) ?? 0) + 1)
  }
  let best: TechGroup | null = null
  let bestCount = 0
  for (const [group, count] of counts) {
    if (count > bestCount) {
      best = group
      bestCount = count
    }
  }
  if (best !== null) return best
  return stack.length > 0 ? 'core' : null
}

export function patternId(group: TechGroup): string {
  return `litho-${group}`
}
