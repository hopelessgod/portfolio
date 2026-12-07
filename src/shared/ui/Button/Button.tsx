import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

import { cx } from '@/shared/lib/cx'

import styles from './Button.module.css'

type Variant = 'primary' | 'secondary' | 'ghost'

interface CommonProps {
  readonly variant?: Variant
  readonly children: ReactNode
}

export function Button({
  variant = 'secondary',
  className,
  type = 'button',
  children,
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={cx(styles.button, styles[variant], className)} {...rest}>
      {children}
    </button>
  )
}

/** Navigation styled as a button: keeps link semantics (new tab, copy link). */
export function ButtonLink({
  variant = 'secondary',
  className,
  children,
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={cx(styles.button, styles[variant], className)} {...rest}>
      {children}
    </a>
  )
}
