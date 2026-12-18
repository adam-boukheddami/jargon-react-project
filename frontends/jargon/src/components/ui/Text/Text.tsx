import clsx from 'clsx'
import type { ReactNode } from 'react'
import styles from './Text.module.scss'

export type TextTone = 'default' | 'muted' | 'danger' | 'success'
export type TextSize = 'normal' | 'small'

export interface TextProps {
  as?: 'p' | 'span' | 'div'
  tone?: TextTone
  size?: TextSize
  children: ReactNode
}

export default function Text({ as: Component = 'p', tone = 'default', size = 'normal', children }: TextProps) {
  return <Component className={clsx(tone !== 'default' && styles[tone], size === 'small' && styles.small) || undefined}>{children}</Component>
}
