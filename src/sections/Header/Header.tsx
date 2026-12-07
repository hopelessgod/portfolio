import { useTranslation } from 'react-i18next'

import { PROFILE } from '@/content/profile'
import { setLocale } from '@/shared/i18n'
import { useLocale } from '@/shared/i18n/useLocale'
import { cx } from '@/shared/lib/cx'
import { LOCALES } from '@/shared/lib/locale'
import { useTheme } from '@/shared/lib/theme'
import { Icon, LiquidGlass } from '@/shared/ui'

import styles from './Header.module.css'

const SECTIONS = [
  { id: 'log', key: 'nav.log' },
  { id: 'stack', key: 'nav.stack' },
  { id: 'experience', key: 'nav.experience' },
  { id: 'contact', key: 'nav.contact' },
] as const

/** The wellhead: a floating glass bar over the log. */
export function Header() {
  const { t } = useTranslation()
  const locale = useLocale()
  const [theme, setTheme] = useTheme()
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    <header className={styles.wrap}>
      <LiquidGlass className={styles.bar}>
        <a href="#top" className={styles.brand}>
          <svg className={styles.mark} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M5 2v20M5 7h3M5 12h3M5 17h3" />
            <path d="M14 2c3 3-3 5 1 8s-2 5 2 8 1 3 1 4" className={styles.markCurve} />
          </svg>
          <span translate="no">{PROFILE.name[locale]}</span>
        </a>

        <nav className={styles.nav} aria-label={t('a11y.mainNav')}>
          <ul>
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{t(section.key)}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.controls}>
          <fieldset className={styles.segmented}>
            <legend className="visually-hidden">{t('a11y.language')}</legend>
            {LOCALES.map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                className={cx(styles.segment, code === locale && styles.segmentActive)}
                aria-pressed={code === locale}
                onClick={() => setLocale(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </fieldset>
          <button
            type="button"
            className={styles.iconButton}
            aria-label={t(nextTheme === 'dark' ? 'a11y.themeToDark' : 'a11y.themeToLight')}
            onClick={() => setTheme(nextTheme)}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
        </div>
      </LiquidGlass>
    </header>
  )
}
