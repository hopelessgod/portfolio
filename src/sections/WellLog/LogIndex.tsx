import { useTranslation } from 'react-i18next'

import type { Project } from '@/content/projects'
import { useLocale } from '@/shared/i18n/useLocale'
import { formatPeriod } from '@/shared/lib/period'

import styles from './WellLog.module.css'

interface LogIndexProps {
  readonly projects: readonly Project[]
  readonly activeId: string | null
}

/** The log header's interval index: follows scroll, jumps on click. */
export function LogIndex({ projects, activeId }: LogIndexProps) {
  const { t } = useTranslation()
  const locale = useLocale()
  const active = projects.find((project) => project.id === activeId) ?? projects[0]

  return (
    <nav className={styles.index} aria-label={t('log.index')}>
      {active && (
        <p className={styles.readout} aria-hidden="true">
          <span className={styles.label}>{t('log.interval')}</span>
          <span className="mono">
            {active.period
              ? formatPeriod(active.period, locale, t('log.present'))
              : t('log.dateUnknown')}
          </span>
        </p>
      )}
      <ol className={styles.indexList}>
        {projects.map((project) => (
          <li key={project.id}>
            <a
              href={`#${project.id}`}
              className={styles.indexLink}
              aria-current={project.id === activeId ? 'location' : undefined}
            >
              {project.title[locale]}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
