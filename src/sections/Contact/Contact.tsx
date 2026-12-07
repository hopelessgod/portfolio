import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import coreSample from '@/assets/core-sample.webp'
import { PROFILE } from '@/content/profile'
import { ButtonLink, Icon } from '@/shared/ui'

import styles from './Contact.module.css'

type CopyState = 'idle' | 'copied' | 'failed'

const RESET_AFTER_MS = 2400

export function Contact() {
  const { t } = useTranslation()
  const [copyState, setCopyState] = useState<CopyState>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopyState('idle'), RESET_AFTER_MS)
  }

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <figure className={styles.tray}>
        <img
          src={coreSample}
          width={1580}
          height={340}
          loading="lazy"
          decoding="async"
          alt={t('contact.illustration')}
        />
      </figure>

      <div className={styles.body}>
        <h2 id="contact-title" className={styles.title}>
          {t('contact.title')}
        </h2>
        <p className={styles.lead}>{t('contact.lead')}</p>

        <div className={styles.emailRow}>
          <a className={styles.email} href={`mailto:${PROFILE.email}`} translate="no">
            {PROFILE.email}
          </a>
          <button
            type="button"
            className={styles.copy}
            onClick={() => void copyEmail()}
            aria-label={t('contact.copy')}
          >
            <Icon name={copyState === 'copied' ? 'check' : 'copy'} />
          </button>
          <output className={styles.status} aria-live="polite">
            {copyState === 'copied' && t('contact.copied')}
            {copyState === 'failed' && t('contact.copyFailed')}
          </output>
        </div>

        <div className={styles.actions}>
          <ButtonLink variant="primary" href={`mailto:${PROFILE.email}`}>
            <Icon name="mail" />
            {t('hero.write')}
          </ButtonLink>
          <ButtonLink href={PROFILE.github} target="_blank" rel="noreferrer">
            <Icon name="github" />
            {t('hero.github')}
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
