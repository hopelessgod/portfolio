import { describe, expect, it } from 'vitest'

import type { TechId } from '@/content/technologies'

import { splitStack } from './splitStack'

const stack: TechId[] = [
  'react',
  'typescript',
  'mui',
  'storybook',
  'vitest',
  'testingLibrary',
  'figma',
]

describe('splitStack', () => {
  it('keeps short stacks whole', () => {
    expect(splitStack(['react', 'vite'], null)).toEqual({ lead: ['react', 'vite'], rest: [] })
  })

  it('shows five technologies and moves the rest to the core', () => {
    expect(splitStack(stack, null)).toEqual({
      lead: ['react', 'typescript', 'mui', 'storybook', 'vitest'],
      rest: ['testingLibrary', 'figma'],
    })
  })

  it('pulls the filtered technology into the lead', () => {
    expect(splitStack(stack, 'figma')).toEqual({
      lead: ['react', 'typescript', 'mui', 'storybook', 'figma'],
      rest: ['vitest', 'testingLibrary'],
    })
  })
})
