import { useId } from 'react'
import { useTranslation } from 'react-i18next'

import type { Project } from '@/content/projects'
import { techLabel, type TechId } from '@/content/technologies'
import type { TechFilter } from '@/features/tech-filter'
import { useLocale } from '@/shared/i18n/useLocale'
import { cx } from '@/shared/lib/cx'
import { formatPeriod } from '@/shared/lib/period'
import { Icon, LiquidGlass } from '@/shared/ui'

import { splitStack } from './splitStack'
import styles from './WellLog.module.css'

interface TechChipsProps {
  readonly stack: readonly TechId[]
  readonly filter: TechFilter
  readonly label: string
}

function TechChips({ stack, filter, label }: TechChipsProps) {
  const { t } = useTranslation()
  return (
    <ul className={styles.chips} aria-label={label}>
      {stack.map((tech) => {
        const active = filter.tech === tech
        return (
          <li key={tech}>
            <button
              type="button"
              className={cx(styles.chip, active && styles.chipActive)}
              aria-pressed={active}
              title={t('log.filterBy', { tech: techLabel(tech) })}
              onClick={() => filter.toggleTech(tech)}
              translate="no"
            >
              {techLabel(tech)}
            </button>
          </li>
        )
      })}
    </ul>
  )
}

interface IntervalProps {
  readonly project: Project
  readonly isOpen: boolean
  readonly onToggle: (id: string) => void
  readonly filter: TechFilter
}

export function Interval({ project, isOpen, onToggle, filter }: IntervalProps) {
  const { t } = useTranslation()
  const locale = useLocale()
  const coreId = useId()
  const titleId = useId()

  const highlights = project.highlights[locale]
  const { lead, rest } = splitStack(project.stack, filter.tech)
  const hasCore = highlights.length > 0 || (project.links?.length ?? 0) > 0 || rest.length > 0
  const matches = filter.matches(project)

  return (
    <article
      id={project.id}
      className={styles.interval}
      data-match={filter.tech === null ? undefined : matches}
      aria-labelledby={titleId}
    >
      <div className={styles.band}>
        <div className={styles.bandHead}>
          <h4 id={titleId} className={styles.intervalTitle}>
            {project.title[locale]}
          </h4>
          <p className={styles.intervalMeta}>
            <span>{project.context[locale]}</span>
            <span className="mono">
              {project.period
                ? formatPeriod(project.period, locale, t('log.present'))
                : t('log.dateUnknown')}
            </span>
          </p>
        </div>

        <p className={styles.summary}>{project.summary[locale]}</p>
        <p className={styles.role}>
          <span className={styles.label}>{t('log.role')}</span> {project.role[locale]}
        </p>

        {project.stack.length > 0 ? (
          <div className={styles.stackRow}>
            <TechChips stack={lead} filter={filter} label={t('log.stack')} />
            {rest.length > 0 && (
              <button
                type="button"
                className={styles.chipMore}
                aria-expanded={isOpen}
                aria-controls={coreId}
                aria-label={t('log.stackMore', { count: rest.length })}
                onClick={() => onToggle(project.id)}
              >
                +{rest.length}
              </button>
            )}
          </div>
        ) : null}

        {hasCore && (
          <button
            type="button"
            className={styles.coreToggle}
            aria-expanded={isOpen}
            aria-controls={coreId}
            onClick={() => onToggle(project.id)}
          >
            <Icon name="plus" size={18} className={styles.coreToggleIcon} />
            {isOpen ? t('log.close') : t('log.open')}
          </button>
        )}
      </div>

      {hasCore && (
        <div className={styles.coreWrap} data-open={isOpen} id={coreId} inert={!isOpen}>
          <div className={styles.coreClip}>
            <LiquidGlass className={styles.core}>
              {highlights.length > 0 && (
                <>
                  <h5 className={styles.coreTitle}>{t('log.whatIDid')}</h5>
                  <ul className={styles.highlights}>
                    {highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}
              {rest.length > 0 && (
                <div className={styles.coreStack}>
                  <h5 className={styles.coreTitle}>{t('log.stackRest')}</h5>
                  <TechChips stack={rest} filter={filter} label={t('log.stackRest')} />
                </div>
              )}
              {project.links && project.links.length > 0 && (
                <ul className={styles.links}>
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} target="_blank" rel="noreferrer">
                        {link.label[locale]}
                        <Icon name="arrowUpRight" size={16} />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </LiquidGlass>
          </div>
        </div>
      )}
    </article>
  )
}
