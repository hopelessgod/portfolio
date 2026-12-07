import type { TechId } from '@/content/technologies'

/** How many technologies the band shows; the rest live in the core panel. */
const LEAD_STACK_SIZE = 5

/**
 * Splits a stack into the lead shown on the band and the rest shown in the
 * core. The technology being filtered always stays in the lead.
 */
export function splitStack(
  stack: readonly TechId[],
  active: TechId | null,
): { lead: TechId[]; rest: TechId[] } {
  if (stack.length <= LEAD_STACK_SIZE) return { lead: [...stack], rest: [] }
  let lead = stack.slice(0, LEAD_STACK_SIZE)
  if (active !== null && stack.includes(active) && !lead.includes(active)) {
    lead = [...stack.slice(0, LEAD_STACK_SIZE - 1), active]
  }
  return { lead, rest: stack.filter((tech) => !lead.includes(tech)) }
}
