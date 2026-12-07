import type { Localized } from '@/shared/lib/locale'
import type { Period } from '@/shared/lib/period'

import type { TechId } from './technologies'

/** The three log tracks: where the effort in a project went. */
export const TRACKS = ['interface', 'data', 'quality'] as const

export type TrackId = (typeof TRACKS)[number]

export type ProjectKind = 'work' | 'personal'

export interface ProjectLink {
  readonly label: Localized
  readonly href: string
}

export interface Project {
  /** Stable slug: used for anchors and the `?project=` query param. */
  readonly id: string
  readonly kind: ProjectKind
  readonly title: Localized
  readonly context: Localized
  /** `null` when the dates are not confirmed yet. */
  readonly period: Period | null
  readonly role: Localized
  readonly summary: Localized
  readonly highlights: Localized<readonly string[]>
  readonly stack: readonly TechId[]
  /**
   * Relative share of the work per track, 0–1. Drives the log curves.
   * Authored by hand from what the project involved, not measured.
   */
  readonly profile: Readonly<Record<TrackId, number>>
  readonly links?: readonly ProjectLink[]
}

const NDA_CONTEXT: Localized = {
  ru: 'Нефтесервисная компания · под NDA',
  en: 'Oilfield services company · under NDA',
}

export const PROJECTS: readonly Project[] = [
  {
    id: 'well-data-platform',
    kind: 'work',
    title: { ru: 'Платформа скважинных данных', en: 'Well data platform' },
    context: NDA_CONTEXT,
    period: { start: '2026-04', end: null },
    role: { ru: 'Frontend-разработчик', en: 'Frontend developer' },
    summary: {
      ru: 'Управление, импорт и визуализация данных скважин: датасеты, мнемоники, waveform и векторные данные, real-time соединения.',
      en: 'Managing, importing and visualising well data: datasets, mnemonics, waveform and vector data, real-time connections.',
    },
    highlights: {
      ru: [
        'Дерево датасетов, таблица мнемоник, просмотр waveform и векторных данных, редактор геометрии.',
        'Real-time соединения на WebSocket и SignalR.',
        'Мультизагрузка больших файлов через Service Worker.',
        'С нуля — модуль калькулятора IFS и авторизация с проверкой ролей.',
        'Полный редизайн интерфейса по макетам Figma.',
      ],
      en: [
        'Dataset tree, mnemonics table, waveform and vector data viewers, geometry editor.',
        'Real-time connections over WebSocket and SignalR.',
        'Parallel upload of large files through a Service Worker.',
        'Built from scratch: the IFS calculator module and role-checked authorisation.',
        'Full interface redesign from Figma mock-ups.',
      ],
    },
    stack: [
      'react',
      'typescript',
      'tanstackQuery',
      'tanstackTable',
      'tanstackVirtual',
      'zustand',
      'signalr',
      'websocket',
      'serviceWorker',
      'uplot',
      'recharts',
      'radix',
      'tailwind',
      'shadcn',
      'openapi',
      'reactHookForm',
      'zod',
      'i18next',
      'figma',
      'vite',
      'docker',
    ],
    profile: { interface: 0.78, data: 0.96, quality: 0.55 },
  },
  {
    id: 'equipment-logistics',
    kind: 'work',
    title: { ru: 'Логистика оборудования и заявок', en: 'Equipment logistics & requests' },
    context: NDA_CONTEXT,
    period: { start: '2025-05', end: null },
    role: { ru: 'Frontend-разработчик', en: 'Frontend developer' },
    summary: {
      ru: 'Ролевая система для 14 ролей: заявки, отгрузки, согласования и приёмка оборудования от начала до конца.',
      en: 'A role-based system for 14 roles: requests, shipments, approvals and equipment acceptance end to end.',
    },
    highlights: {
      ru: [
        'Ролевой интерфейс: отдельные представления и права для 14 ролей, процессы согласования, подотгрузок, приёмки и отмены.',
        'Перевод кодовой базы с JavaScript на TypeScript под строгим ESLint — около 480 модулей, без any.',
        'Разрозненные fetch заменены на TanStack Query с инвалидацией кеша и уведомлениями: страницы грузятся в 2–3 раза быстрее.',
        'Календарный план с диаграммой Ганта, статистика с графиками, экспорт в Excel, фильтры таблиц с сохранением в URL.',
        'Около 70% ключевой логики покрыто тестами на Vitest и React Testing Library.',
      ],
      en: [
        'Role-based interface: separate views and permissions for 14 roles, with approval, partial-shipment, acceptance and cancellation flows.',
        'Migrated the codebase from JavaScript to TypeScript under strict ESLint: about 480 modules, no any.',
        'Replaced scattered fetch calls with TanStack Query, cache invalidation and notifications: pages load 2–3× faster.',
        'Gantt-chart schedule, statistics with charts, Excel export and table filters persisted in the URL.',
        'About 70% of the key logic covered with Vitest and React Testing Library.',
      ],
    },
    stack: [
      'react',
      'typescript',
      'tanstackQuery',
      'tanstackTable',
      'tanstackVirtual',
      'mui',
      'muiX',
      'devextreme',
      'dndKit',
      'motion',
      'reactHookForm',
      'zod',
      'exceljs',
      'vitest',
      'testingLibrary',
      'eslint',
      'vite',
      'docker',
      'gitlabCi',
    ],
    profile: { interface: 0.86, data: 0.8, quality: 0.9 },
  },
  {
    id: 'corporate-ui-kit',
    kind: 'work',
    title: { ru: 'Корпоративный UI-кит', en: 'Corporate UI kit' },
    context: NDA_CONTEXT,
    period: { start: '2025-09', end: null },
    role: { ru: 'Разработчик компонентов', en: 'Component developer' },
    summary: {
      ru: 'Общая библиотека компонентов на MUI, на которой собраны внутренние приложения компании.',
      en: 'A shared MUI-based component library that the company’s internal apps are built on.',
    },
    highlights: {
      ru: [
        '9 компонентов: TextField, Autocomplete, Dialog, Badge, Skeleton и другие.',
        'Каждый компонент — с историями в Storybook и тестами на Vitest.',
      ],
      en: [
        '9 components, including TextField, Autocomplete, Dialog, Badge and Skeleton.',
        'Every component ships with Storybook stories and Vitest tests.',
      ],
    },
    stack: ['react', 'typescript', 'mui', 'storybook', 'vitest', 'testingLibrary', 'figma'],
    profile: { interface: 0.96, data: 0.18, quality: 0.84 },
  },
  {
    id: 'frontend-template',
    kind: 'work',
    title: { ru: 'Шаблон фронтенд-приложений', en: 'Frontend app template' },
    context: NDA_CONTEXT,
    period: { start: '2026-11', end: '2026-11' },
    role: { ru: 'Участник разработки', en: 'Contributor' },
    summary: {
      ru: 'Стартовый шаблон для новых внутренних админ-панелей: от дизайн-токенов до доставки в Kubernetes.',
      en: 'A starter template for new internal admin panels, from design tokens to delivery into Kubernetes.',
    },
    highlights: {
      ru: [
        'Светлая и тёмная темы, адаптивная вёрстка, дизайн-токены из Figma как единый источник для MUI и CSS.',
        'Вход через Keycloak, генерация API-клиента из OpenAPI.',
        'Тесты в браузерном режиме Vitest и E2E на Playwright.',
      ],
      en: [
        'Light and dark themes, responsive layout, Figma design tokens as the single source for MUI and CSS.',
        'Keycloak sign-in and an API client generated from OpenAPI.',
        'Vitest browser-mode tests and Playwright end-to-end tests.',
      ],
    },
    stack: [
      'react',
      'typescript',
      'mui',
      'tanstackRouter',
      'tanstackQuery',
      'tanstackTable',
      'reactHookForm',
      'zod',
      'openapi',
      'keycloak',
      'vitest',
      'playwright',
      'eslint',
      'vite',
      'docker',
      'gitlabCi',
    ],
    profile: { interface: 0.6, data: 0.55, quality: 0.92 },
  },
  {
    id: 'runic-chart',
    kind: 'personal',
    title: { ru: 'Рунная карта', en: 'Runic Chart' },
    context: { ru: 'Лендинг · личный проект', en: 'Landing page · personal project' },
    period: { start: '2026-05', end: '2026-05' },
    role: { ru: 'Дизайн и разработка', en: 'Design & development' },
    summary: {
      ru: 'Лендинг для построения натальной карты.',
      en: 'A landing page for building a natal chart.',
    },
    highlights: {
      ru: ['Собран на React и Vite с включённым React Compiler.'],
      en: ['Built with React and Vite, with the React Compiler enabled.'],
    },
    stack: ['react', 'javascript', 'css', 'vite', 'vercel'],
    profile: { interface: 0.92, data: 0.16, quality: 0.3 },
    links: [
      {
        label: { ru: 'Код на GitHub', en: 'Code on GitHub' },
        href: 'https://github.com/hopelessgod/rynaya-karta',
      },
    ],
  },
  {
    id: 'shalom-bayit',
    kind: 'personal',
    title: { ru: 'Шалом Байит', en: 'Shalom Bayit' },
    context: { ru: 'Лендинг · личный проект', en: 'Landing page · personal project' },
    period: { start: '2026-05', end: '2026-05' },
    role: { ru: 'Дизайн и разработка', en: 'Design & development' },
    summary: {
      ru: 'Атмосферный лендинг для консультаций пар перед браком и в браке.',
      en: 'A cinematic landing page for premarital and couples counselling.',
    },
    highlights: {
      ru: ['Статический сайт на React без шага сборки, задеплоен на Vercel.'],
      en: ['A static React site with no build step, deployed on Vercel.'],
    },
    stack: ['react', 'javascript', 'html', 'css', 'vercel'],
    profile: { interface: 0.88, data: 0.08, quality: 0.24 },
    links: [
      {
        label: { ru: 'Код на GitHub', en: 'Code on GitHub' },
        href: 'https://github.com/hopelessgod/shalom-bait',
      },
    ],
  },
  {
    id: 'psychologist-site',
    kind: 'personal',
    title: { ru: 'Сайт психолога-консультанта', en: 'Counselling psychologist site' },
    context: { ru: 'Сайт-визитка · личный проект', en: 'Business-card site · personal project' },
    period: { start: '2026-02', end: '2026-03' },
    role: { ru: 'Дизайн и разработка', en: 'Design & development' },
    summary: {
      ru: 'Двуязычный сайт-визитка с услугами и контактами специалиста.',
      en: 'A bilingual business-card site with the specialist’s services and contacts.',
    },
    highlights: {
      ru: ['React, TypeScript и MUI, два языка на i18next.'],
      en: ['React, TypeScript and MUI, two languages via i18next.'],
    },
    stack: ['react', 'typescript', 'mui', 'i18next', 'vite'],
    profile: { interface: 0.84, data: 0.1, quality: 0.36 },
  },
  {
    id: 'agaya-app',
    kind: 'personal',
    title: { ru: 'AgayaApp', en: 'AgayaApp' },
    context: { ru: 'Лендинг', en: 'Landing page' },
    period: { start: '2026-01', end: '2026-01', precision: 'year' },
    role: { ru: 'Разработка', en: 'Development' },
    summary: {
      ru: 'Лендинг для приложения AgayaApp.',
      en: 'A landing page for the AgayaApp application.',
    },
    highlights: { ru: [], en: [] },
    stack: ['react', 'vite'],
    profile: { interface: 0.8, data: 0.1, quality: 0.26 },
  },
  {
    id: 'parsewin',
    kind: 'work',
    title: { ru: 'Parsewin', en: 'Parsewin' },
    context: { ru: 'parsewin.com', en: 'parsewin.com' },
    period: { start: '2026-01', end: '2026-01', precision: 'year' },
    role: { ru: 'Участник разработки', en: 'Contributor' },
    summary: {
      ru: 'Большой парсер букмекерских контор.',
      en: 'A large-scale bookmaker odds parser.',
    },
    highlights: { ru: [], en: [] },
    stack: [],
    profile: { interface: 0.32, data: 0.9, quality: 0.4 },
    links: [{ label: { ru: 'parsewin.com', en: 'parsewin.com' }, href: 'https://parsewin.com' }],
  },
  {
    id: 'valletta-bench',
    kind: 'work',
    title: { ru: 'Valletta Bench', en: 'Valletta Bench' },
    context: { ru: 'Valletta Software', en: 'Valletta Software' },
    period: { start: '2025-01', end: '2025-04' },
    role: { ru: 'Веб-разработчик', en: 'Web developer' },
    summary: {
      ru: 'Веб-приложение для анализа загрузки разработчиков по данным из Excel (Valletta Bench, BenchChecker).',
      en: 'A web app that analyses developer workload from Excel data (Valletta Bench, BenchChecker).',
    },
    highlights: {
      ru: [
        'Анализ загрузки разработчиков на основе выгрузок Excel.',
        'Автоматизация обработки лидов с Upwork с интеграцией в HubSpot CRM: вместо ~10 минут ручной работы — одно действие.',
      ],
      en: [
        'Developer workload analysis built on Excel exports.',
        'Automated Upwork lead processing with a HubSpot CRM integration: from about 10 minutes of manual work to a single action.',
      ],
    },
    stack: ['react', 'javascript', 'hubspot'],
    profile: { interface: 0.55, data: 0.76, quality: 0.3 },
  },
  {
    id: 'liga-website',
    kind: 'work',
    title: { ru: 'Корпоративный сайт «ОП Лига»', en: 'OP Liga corporate website' },
    context: { ru: 'ООО «ОП ЛИГА»', en: 'OP LIGA LLC' },
    period: { start: '2023-06', end: '2023-09' },
    role: { ru: 'Веб-разработчик', en: 'Web developer' },
    summary: {
      ru: 'Адаптивный кроссбраузерный сайт компании.',
      en: 'A responsive, cross-browser company website.',
    },
    highlights: {
      ru: ['Вёрстка и логика на HTML, CSS и JavaScript без фреймворков.'],
      en: ['Markup and behaviour in plain HTML, CSS and JavaScript.'],
    },
    stack: ['html', 'css', 'javascript'],
    profile: { interface: 0.74, data: 0.06, quality: 0.24 },
  },
]

export function projectsUsing(tech: TechId, projects: readonly Project[] = PROJECTS): Project[] {
  return projects.filter((project) => project.stack.includes(tech))
}
