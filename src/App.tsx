import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import { useTranslation } from 'react-i18next'

import { useInitialAnchor } from '@/shared/lib/useInitialAnchor'

import { LithologyPatterns } from '@/features/lithology'
import { Contact } from '@/sections/Contact/Contact'
import { Experience } from '@/sections/Experience/Experience'
import { Footer } from '@/sections/Footer/Footer'
import { Header } from '@/sections/Header/Header'
import { Hero } from '@/sections/Hero/Hero'
import { Lithology } from '@/sections/Lithology/Lithology'
import { WellLog } from '@/sections/WellLog/WellLog'
import { LiquidGlassFilter } from '@/shared/ui'

import styles from './App.module.css'

export function App() {
  const { t } = useTranslation()
  useInitialAnchor()

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <LiquidGlassFilter />
        <LithologyPatterns />
        <a className={styles.skip} href="#main">
          {t('a11y.skipToContent')}
        </a>
        <Header />
        <main id="main" tabIndex={-1} className={styles.main}>
          <span id="top" />
          <WellLog header={<Hero />} />
          <Lithology />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </LazyMotion>
    </MotionConfig>
  )
}
