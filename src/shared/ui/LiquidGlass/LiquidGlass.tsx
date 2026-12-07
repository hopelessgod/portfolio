import type { ElementType, HTMLAttributes, ReactNode } from 'react'

import { cx } from '@/shared/lib/cx'

import styles from './LiquidGlass.module.css'

interface LiquidGlassProps extends HTMLAttributes<HTMLElement> {
  readonly as?: ElementType
  readonly children: ReactNode
}

export function LiquidGlass({ as: Component = 'div', className, ...rest }: LiquidGlassProps) {
  return <Component className={cx(styles.glass, className)} {...rest} />
}

/*
 * Displacement map: red encodes horizontal shift, green vertical. Both sit at
 * the neutral 50% in the middle and ramp at the edges, so only the rim of the
 * pane bends the backdrop — the way a thick lens edge does.
 */
const DISPLACEMENT_MAP = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
    <defs>
      <linearGradient id="x"><stop offset="0" stop-color="#000"/><stop offset=".14" stop-color="#800000"/><stop offset=".86" stop-color="#800000"/><stop offset="1" stop-color="#f00"/></linearGradient>
      <linearGradient id="y" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".22" stop-color="#008000"/><stop offset=".78" stop-color="#008000"/><stop offset="1" stop-color="#0f0"/></linearGradient>
    </defs>
    <rect width="200" height="200" fill="url(#x)"/>
    <rect width="200" height="200" fill="url(#y)" style="mix-blend-mode:screen"/>
  </svg>`,
)}`

/** Rendered once at the app root; referenced by `.glass` in Chromium. */
export function LiquidGlassFilter() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
      <filter
        id="liquid-glass"
        x="0"
        y="0"
        width="100%"
        height="100%"
        filterUnits="objectBoundingBox"
        primitiveUnits="objectBoundingBox"
        colorInterpolationFilters="sRGB"
      >
        <feImage
          href={DISPLACEMENT_MAP}
          x="0"
          y="0"
          width="1"
          height="1"
          preserveAspectRatio="none"
          result="map"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="map"
          scale="0.06"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  )
}
