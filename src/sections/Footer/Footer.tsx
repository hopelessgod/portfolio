import { useTranslation } from 'react-i18next'

import { PROFILE } from '@/content/profile'
import { useLocale } from '@/shared/i18n/useLocale'

import styles from './Footer.module.css'

const YEAR = new Date().getFullYear()

export function Footer() {
  const { t } = useTranslation()
  const locale = useLocale()

  return (
    <footer className={styles.footer}>
      <p>
        © <span className="mono">{YEAR}</span> {PROFILE.name[locale]}
      </p>
      <p>{t('footer.builtWith')}</p>
    </footer>
  )
}
