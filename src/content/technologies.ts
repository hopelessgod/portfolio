import type { Localized } from '@/shared/lib/locale'

/** Lithology groups: how the stack is classified in the legend. */
export const TECH_GROUPS = [
  'core',
  'ui',
  'data',
  'realtime',
  'quality',
  'delivery',
  'other',
] as const

export type TechGroup = (typeof TECH_GROUPS)[number]

export const TECH_GROUP_LABELS: Record<TechGroup, Localized> = {
  core: { ru: 'Основа', en: 'Core' },
  ui: { ru: 'Интерфейс и дизайн', en: 'UI & design' },
  data: { ru: 'Данные и состояние', en: 'Data & state' },
  realtime: { ru: 'Real-time и фон', en: 'Real-time & background' },
  quality: { ru: 'Тесты и качество', en: 'Testing & quality' },
  delivery: { ru: 'Сборка и доставка', en: 'Build & delivery' },
  other: { ru: 'Ещё работал с', en: 'Also worked with' },
}

interface Technology {
  readonly label: string
  readonly group: TechGroup
}

export const TECHNOLOGIES = {
  react: { label: 'React', group: 'core' },
  typescript: { label: 'TypeScript', group: 'core' },
  javascript: { label: 'JavaScript', group: 'core' },
  html: { label: 'HTML', group: 'core' },
  css: { label: 'CSS', group: 'core' },

  mui: { label: 'MUI', group: 'ui' },
  muiX: { label: 'MUI X', group: 'ui' },
  devextreme: { label: 'DevExtreme', group: 'ui' },
  radix: { label: 'Radix UI', group: 'ui' },
  tailwind: { label: 'Tailwind CSS', group: 'ui' },
  shadcn: { label: 'shadcn/ui', group: 'ui' },
  storybook: { label: 'Storybook', group: 'ui' },
  motion: { label: 'Motion', group: 'ui' },
  dndKit: { label: 'dnd kit', group: 'ui' },
  i18next: { label: 'i18next', group: 'ui' },
  figma: { label: 'Figma', group: 'ui' },

  tanstackQuery: { label: 'TanStack Query', group: 'data' },
  tanstackTable: { label: 'TanStack Table', group: 'data' },
  tanstackVirtual: { label: 'TanStack Virtual', group: 'data' },
  tanstackRouter: { label: 'TanStack Router', group: 'data' },
  zustand: { label: 'Zustand', group: 'data' },
  reactHookForm: { label: 'React Hook Form', group: 'data' },
  zod: { label: 'Zod', group: 'data' },
  openapi: { label: 'OpenAPI', group: 'data' },
  recharts: { label: 'Recharts', group: 'data' },
  uplot: { label: 'uPlot', group: 'data' },
  exceljs: { label: 'ExcelJS', group: 'data' },

  websocket: { label: 'WebSocket', group: 'realtime' },
  signalr: { label: 'SignalR', group: 'realtime' },
  serviceWorker: { label: 'Service Worker', group: 'realtime' },

  vitest: { label: 'Vitest', group: 'quality' },
  testingLibrary: { label: 'React Testing Library', group: 'quality' },
  playwright: { label: 'Playwright', group: 'quality' },
  eslint: { label: 'ESLint', group: 'quality' },

  vite: { label: 'Vite', group: 'delivery' },
  docker: { label: 'Docker', group: 'delivery' },
  gitlabCi: { label: 'GitLab CI/CD', group: 'delivery' },
  keycloak: { label: 'Keycloak', group: 'delivery' },
  vercel: { label: 'Vercel', group: 'delivery' },
  hubspot: { label: 'HubSpot API', group: 'delivery' },

  jest: { label: 'Jest', group: 'other' },
  sonarqube: { label: 'SonarQube', group: 'other' },
  node: { label: 'Node.js', group: 'other' },
  fastify: { label: 'Fastify', group: 'other' },
  postgresql: { label: 'PostgreSQL', group: 'other' },
  mongodb: { label: 'MongoDB', group: 'other' },
  mysql: { label: 'MySQL', group: 'other' },
  reactNative: { label: 'React Native (Expo)', group: 'other' },
  shopify: { label: 'Shopify Liquid', group: 'other' },
} as const satisfies Record<string, Technology>

export type TechId = keyof typeof TECHNOLOGIES

export function isTechId(value: unknown): value is TechId {
  return typeof value === 'string' && Object.hasOwn(TECHNOLOGIES, value)
}

export function techLabel(id: TechId): string {
  return TECHNOLOGIES[id].label
}

export function techsInGroup(group: TechGroup): TechId[] {
  return (Object.keys(TECHNOLOGIES) as TechId[]).filter((id) => TECHNOLOGIES[id].group === group)
}
