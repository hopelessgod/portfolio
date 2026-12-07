import { useTranslation } from 'react-i18next'

import { PROFILE } from '@/content/profile'
import { useLocale } from '@/shared/i18n/useLocale'
import { ButtonLink, Icon } from '@/shared/ui'

import styles from './Hero.module.css'

/** The log header: who drilled this well. Sits in the log's left column. */
export function Hero() {
  const { t } = useTranslation()
  const locale = useLocale()

  return (
    <div className={styles.hero}>
      <h1 className={styles.name}>{PROFILE.name[locale]}</h1>
      <p className={styles.role}>{t('hero.role')}</p>
      <p className={styles.summary}>{t('hero.summary')}</p>
      <div className={styles.actions}>
        <ButtonLink variant="primary" href={`mailto:${PROFILE.email}`} data-primary-action>
          <Icon name="mail" />
          {t('hero.write')}
        </ButtonLink>
        <ButtonLink
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          className={styles.github}
        >
          <Icon name="github" />
          {t('hero.github')}
        </ButtonLink>
        {PROFILE.resume.map((file) => (
          <ButtonLink key={file.href} href={file.href} download>
            <Icon name="arrowDown" />
            {file.label[locale]}
          </ButtonLink>
        ))}
      </div>
    </div>
  )
}
