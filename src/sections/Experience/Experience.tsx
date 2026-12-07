import { useTranslation } from 'react-i18next'

import { EDUCATION, EXPERIENCE, PROFILE } from '@/content/profile'
import { useLocale } from '@/shared/i18n/useLocale'
import { formatPeriod } from '@/shared/lib/period'

import styles from './Experience.module.css'

export function Experience() {
  const { t } = useTranslation()
  const locale = useLocale()

  return (
    <section id="experience" className={styles.section} aria-labelledby="experience-title">
      <h2 id="experience-title" className={styles.title}>
        {t('experience.title')}
      </h2>

      <ol className={styles.jobs}>
        {EXPERIENCE.map((job) => (
          <li key={job.id} className={styles.job}>
            <p className={styles.period}>{formatPeriod(job.period, locale, t('log.present'))}</p>
            <div>
              <h3 className={styles.jobTitle}>{job.title[locale]}</h3>
              <p className={styles.company}>{job.company[locale]}</p>
            </div>
            <p className={styles.note}>{job.note[locale]}</p>
          </li>
        ))}
      </ol>

      <div className={styles.extra}>
        <div>
          <h3 className={styles.subTitle}>{t('experience.education')}</h3>
          <p>
            {EDUCATION.degree[locale]}, <span className="mono">{EDUCATION.year}</span>
          </p>
          <p className={styles.muted}>{EDUCATION.school[locale]}</p>
          <p className={styles.muted}>
            {t('experience.english')}: {PROFILE.englishLevel}
          </p>
        </div>
        <div>
          <h3 className={styles.subTitle}>{t('experience.certificates')}</h3>
          <ul className={styles.certs}>
            {EDUCATION.certificates.map((cert) => (
              <li key={cert.title}>
                <span translate="no">{cert.title}</span>{' '}
                <span className={`mono ${styles.muted}`}>{cert.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
