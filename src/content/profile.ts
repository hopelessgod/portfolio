import type { Localized } from '@/shared/lib/locale'
import type { Period } from '@/shared/lib/period'

export interface ContactLink {
  readonly id: 'email' | 'github'
  readonly label: string
  readonly href: string
}

export const PROFILE = {
  name: { ru: 'Андрей Григорьев', en: 'Andrey Grigorev' } satisfies Localized,
  email: 'gandrik2016@gmail.com',
  github: 'https://github.com/hopelessgod',
  englishLevel: 'B2',
  /**
   * Resume downloads. Left empty on purpose: the PDF names the current
   * employer, which the site keeps anonymous. Add public copies to /public
   * and list them here to show the download links.
   */
  resume: [] as ReadonlyArray<{ readonly label: Localized; readonly href: string }>,
} as const

export interface Job {
  readonly id: string
  readonly title: Localized
  readonly company: Localized
  readonly period: Period
  readonly note: Localized
}

export const EXPERIENCE: readonly Job[] = [
  {
    id: 'frontend-developer',
    title: { ru: 'Frontend-разработчик', en: 'Frontend developer' },
    company: { ru: 'Нефтесервисная компания', en: 'Oilfield services company' },
    period: { start: '2025-09', end: null },
    note: {
      ru: 'Внутренние корпоративные системы · ~1 300 коммитов, 250+ merge request’ов',
      en: 'Internal enterprise systems · ~1,300 commits, 250+ merge requests',
    },
  },
  {
    id: 'frontend-intern',
    title: { ru: 'Frontend-разработчик, стажёр', en: 'Frontend developer intern' },
    company: { ru: 'Нефтесервисная компания', en: 'Oilfield services company' },
    period: { start: '2025-05', end: '2025-08' },
    note: {
      ru: 'Внедрил React Query с кешированием и ревалидацией, ускорил страницы в 2–3 раза, закрыл 50+ задач',
      en: 'Introduced React Query with caching and revalidation, made pages 2–3× faster, closed 50+ tasks',
    },
  },
  {
    id: 'valletta',
    title: { ru: 'Веб-разработчик', en: 'Web developer' },
    company: { ru: 'Valletta Software', en: 'Valletta Software' },
    period: { start: '2025-01', end: '2025-04' },
    note: {
      ru: 'Аналитика загрузки разработчиков, автоматизация лидов Upwork → HubSpot',
      en: 'Developer workload analytics, Upwork → HubSpot lead automation',
    },
  },
  {
    id: 'liga',
    title: { ru: 'Веб-разработчик', en: 'Web developer' },
    company: { ru: 'ООО «ОП ЛИГА»', en: 'OP LIGA LLC' },
    period: { start: '2023-06', end: '2023-09' },
    note: {
      ru: 'Адаптивный кроссбраузерный корпоративный сайт',
      en: 'Responsive cross-browser corporate website',
    },
  },
]

export const EDUCATION = {
  degree: {
    ru: 'Бакалавр, программная инженерия',
    en: 'BSc, Software Engineering',
  } satisfies Localized,
  school: {
    ru: 'Южно-Уральский государственный университет',
    en: 'South Ural State University',
  } satisfies Localized,
  year: 2023,
  certificates: [
    { title: 'AI Fundamentals', year: 2025 },
    { title: 'Web Development Fundamentals', year: 2025 },
    { title: 'Building AI Solutions Using Advanced Algorithms', year: 2024 },
    { title: 'IBM MQ on AWS Cloud Developer Essentials', year: 2024 },
  ],
} as const
