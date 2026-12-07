import { useScroll } from 'motion/react'
import { useCallback, useMemo, useRef, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { PROJECTS, TRACKS, projectsUsing } from '@/content/projects'
import { techLabel } from '@/content/technologies'
import { useTechFilter } from '@/features/tech-filter'
import { useSearchParam } from '@/shared/lib/searchParams'
import { useActiveId } from '@/shared/lib/useActiveId'
import { useElementSize } from '@/shared/lib/useElementSize'
import { Button, Icon } from '@/shared/ui'

import { Curves } from './Curves'
import { DepthColumn } from './DepthColumn'
import { groupProjects } from './groupProjects'
import { Interval } from './Interval'
import { LogIndex } from './LogIndex'
import { useIntervalLayout } from './useIntervalLayout'
import styles from './WellLog.module.css'

interface WellLogProps {
  /** The log header: who this log belongs to. Rendered above the index. */
  readonly header: ReactNode
}

const GROUPS = groupProjects(PROJECTS)
const ORDERED = GROUPS.flatMap((group) => group.projects)
const IDS = ORDERED.map((project) => project.id)

export function WellLog({ header }: WellLogProps) {
  const { t } = useTranslation()
  const filter = useTechFilter()
  const [openId, setOpenId] = useSearchParam('project')

  const tracksRef = useRef<HTMLDivElement>(null)
  const size = useElementSize(tracksRef)
  const fieldRef = useRef<HTMLDivElement>(null)
  const field = useElementSize(fieldRef)
  const curveSize = useMemo(
    () => ({ width: field.width, height: size.height }),
    [field.width, size.height],
  )
  const layout = useIntervalLayout(tracksRef, IDS, size)
  const activeId = useActiveId(IDS)

  const { scrollYProgress } = useScroll({
    target: tracksRef,
    offset: ['start 75%', 'end 85%'],
  })

  const toggle = useCallback(
    (id: string) => setOpenId(openId === id ? null : id),
    [openId, setOpenId],
  )

  const matchCount = useMemo(
    () => (filter.tech ? projectsUsing(filter.tech).length : 0),
    [filter.tech],
  )

  return (
    <section className={styles.log} aria-labelledby="log-title">
      <div className={styles.aside}>
        {header}
        <LogIndex projects={ORDERED} activeId={activeId} />
      </div>

      <header className={styles.logHead} id="log">
        <h2 id="log-title" className={styles.logTitle}>
          {t('log.title')}
        </h2>
        <p className={styles.lead}>{t('log.lead')}</p>
      </header>

      <div className={styles.trackHead}>
        <span className={styles.depthUnit} aria-hidden="true">
          {t('log.depth')}
        </span>
        <ul className={styles.trackNames}>
          <li className={styles.remarksName}>{t('log.remarks')}</li>
          {TRACKS.map((track) => (
            <li key={track} data-track={track} title={t(`log.tracks.${track}`)}>
              <span className={styles.trackSwatch} />
              <span className={styles.trackName}>{t(`log.tracks.${track}`)}</span>
              <span className={styles.trackShort} aria-hidden="true">
                {t(`log.tracksShort.${track}`)}
              </span>
              <span className={styles.trackScale}>{t('log.trackScale')}</span>
            </li>
          ))}
        </ul>
        <div className={styles.filterBar} aria-live="polite">
          {filter.tech && (
            <>
              <p>
                {t('log.filterOn', { tech: techLabel(filter.tech) })}
                {' · '}
                <span className="mono">{t('log.filterCount', { count: matchCount })}</span>
              </p>
              <Button variant="ghost" onClick={() => filter.setTech(null)}>
                <Icon name="close" size={16} />
                {t('log.filterReset')}
              </Button>
            </>
          )}
        </div>
      </div>

      <DepthColumn projects={ORDERED} layout={layout} height={size.height} />

      <div className={styles.tracks} ref={tracksRef}>
        <div className={styles.lanes} aria-hidden="true">
          <span className={styles.remarksLane} />
          {TRACKS.map((track) => (
            <span key={track} />
          ))}
        </div>
        <div className={styles.curveField} ref={fieldRef}>
          <Curves projects={ORDERED} layout={layout} size={curveSize} progress={scrollYProgress} />
        </div>

        {GROUPS.map((group) => (
          <div key={group.kind} className={styles.group}>
            <h3 className={styles.groupTitle}>{t(`log.groups.${group.kind}`)}</h3>
            {group.projects.map((project) => (
              <Interval
                key={project.id}
                project={project}
                isOpen={openId === project.id}
                onToggle={toggle}
                filter={filter}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
