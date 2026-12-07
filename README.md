# Andrey Grigorev — portfolio

Personal site of a frontend developer (React, TypeScript). The career is drawn as a **well log**: scrolling is depth, every project is an interval, three curve tracks show where the effort went (interface, data, quality), and the stack is a lithology legend that filters the log.

Сайт-визитка фронтенд-разработчика. Карьера оформлена как каротажная диаграмма: прокрутка — это глубина, проекты — интервалы, кривые в дорожках показывают, куда уходили силы, а стек — это литология, по которой можно отфильтровать диаграмму.

## Features

- **Well log.** A description column with the project text and three curve tracks beside it. Curves draw downward as you scroll, and a recording head follows the current depth.
- **Stack filter.** Pick a technology in the legend or on a project and the log highlights every interval where it was used.
- **Core panel.** "Open the core" reveals what was built, the rest of the stack and links, in a liquid-glass panel.
- **Two languages and two themes.** Russian and English; light and dark, following the system by default.
- **Shareable state.** The filter and the open project live in the URL.

## Stack

| Concern  | Choice                                                                              |
| -------- | ----------------------------------------------------------------------------------- |
| UI       | React 19, CSS Modules on design tokens (custom properties)                          |
| Language | TypeScript in strict mode, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` |
| Build    | Vite                                                                                |
| i18n     | i18next + react-i18next, typed keys, Russian and English                            |
| Motion   | Motion (`LazyMotion`), scroll-linked SVG drawing, CSS transitions                   |
| Quality  | oxlint (react, jsx-a11y, import, vitest), Prettier, Vitest + Testing Library        |

## Getting started

Requires Node.js 22+.

```bash
npm install
npm run dev
```

| Script               | What it does                            |
| -------------------- | --------------------------------------- |
| `npm run dev`        | Dev server on http://localhost:5173     |
| `npm run build`      | Type-check and build to `dist/`         |
| `npm run preview`    | Serve the production build              |
| `npm run check`      | Typecheck, lint, format check and tests |
| `npm run test:watch` | Vitest in watch mode                    |

## Architecture

```
src/
├── App.tsx                 page composition
├── content/                all site content as typed data (projects, stack, experience)
├── features/
│   ├── lithology/          stack groups → hatch patterns, dominant group of a project
│   └── tech-filter/        technology filter stored in ?tech=
├── sections/               one folder per page section (component + CSS module)
│   └── WellLog/            the log: layout measurement, curve geometry, intervals
└── shared/
    ├── i18n/               dictionaries (ru is the source of truth, en is checked against it)
    ├── lib/                framework-free helpers: locale, periods, URL state, theme
    ├── styles/             tokens.css (palette, type, spacing, easing) and global.css
    └── ui/                 Button, Icon, LiquidGlass
```

Decisions worth knowing:

- **Content is data.** Every project, technology and job lives in `src/content` with `Localized<T>` fields. Adding a project is one object; the log, legend and counts update themselves. `content.test.ts` guards ids, translations, stack references and track readings.
- **State lives in the URL.** The technology filter (`?tech=`) and the open project (`?project=`) are kept in the query string via `useSyncExternalStore`, so any view can be shared as a link.
- **Curves come from the real layout.** Interval positions are measured with `ResizeObserver`; `curve.ts` turns them into seeded, deterministic Catmull-Rom paths. It is pure and unit-tested.
- **Text and curves never overlap.** The log reserves a description column (`--remarks`) for text; curves and the recording head live only in the tracks beside it. A band shows five technologies at most, the rest open in the core panel (`splitStack.ts`).
- **Liquid glass, progressively.** All browsers get blur, tint and a specular rim; Chromium also gets edge refraction through an SVG displacement map in `backdrop-filter`.
- **Accessible by default.** Skip link, landmark and heading order, visible focus, `aria-pressed` filters, `aria-expanded` panels, live regions, `prefers-reduced-motion` and `prefers-reduced-transparency` respected, theme applied before first paint.

## Content notes

- Projects at the current employer are described without the company name on purpose.
- `PROFILE.resume` in `src/content/profile.ts` is empty: add public PDF copies to `public/` and list them there to show download buttons.
- A project whose month is unknown uses `precision: 'year'` in its period and is shown as just the year.
