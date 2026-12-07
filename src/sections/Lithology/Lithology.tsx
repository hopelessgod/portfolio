import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { projectsUsing } from '@/content/projects'
import {
  TECH_GROUPS,
  TECH_GROUP_LABELS,
  techLabel,
  techsInGroup,
  type TechId,
} from '@/content/technologies'
import { LithologySwatch } from '@/features/lithology'
import { useTechFilter } from '@/features/tech-filter'
import { useLocale } from '@/shared/i18n/useLocale'
import { cx } from '@/shared/lib/cx'

import styles from './Lithology.module.css'

/** The stack as a lithology legend. Picking a rock lights it up on the log. */
export function Lithology() {
  const { t } = useTranslation()
  const locale = useLocale()
  const filter = useTechFilter()

  const usage = useMemo(() => {
    const counts = new Map<TechId, number>()
    for (const group of TECH_GROUPS) {
      for (const id of techsInGroup(group)) counts.set(id, projectsUsing(id).length)
    }
    return counts
  }, [])

  const pick = (id: TechId) => {
    const activating = filter.tech !== id
    filter.toggleTech(id)
    if (activating) document.getElementById('log')?.scrollIntoView()
  }

  return (
    <section id="stack" className={styles.section} aria-labelledby="stack-title">
      <div className={styles.head}>
        <h2 id="stack-title" className={styles.title}>
          {t('stack.title')}
        </h2>
        <p className={styles.lead}>{t('stack.lead')}</p>
      </div>

      <dl className={styles.legend}>
        {TECH_GROUPS.map((group) => (
          <div key={group} className={styles.row}>
            <dt className={styles.groupName}>
              <LithologySwatch group={group} className={styles.swatch} />
              {TECH_GROUP_LABELS[group][locale]}
            </dt>
            <dd className={styles.items}>
              <ul>
                {techsInGroup(group).map((id) => {
                  const count = usage.get(id) ?? 0
                  const active = filter.tech === id
                  return (
                    <li key={id}>
                      {count > 0 ? (
                        <button
                          type="button"
                          className={cx(styles.item, active && styles.itemActive)}
                          aria-pressed={active}
                          onClick={() => pick(id)}
                        >
                          <span translate="no">{techLabel(id)}</span>
                          <span className={styles.count}>{t('stack.projects', { count })}</span>
                        </button>
                      ) : (
                        <span className={cx(styles.item, styles.itemStatic)}>
                          <span translate="no">{techLabel(id)}</span>
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>
              {group === 'other' && <p className={styles.note}>{t('stack.notInProjects')}</p>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
