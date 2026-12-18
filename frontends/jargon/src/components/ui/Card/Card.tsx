import clsx from 'clsx'
import type { ElementType, FormEventHandler, ReactNode } from 'react'
import styles from './Card.module.scss'

export type CardElement = 'div' | 'li' | 'article' | 'section' | 'form'
export type CardGap = 'none' | 'small' | 'normal'

export interface CardProps {
  as?: CardElement
  gap?: CardGap
  children: ReactNode
  onSubmit?: FormEventHandler
  'aria-label'?: string
  'aria-labelledby'?: string
}

export default function Card({ as = 'div', gap = 'none', ...props }: CardProps) {
  const Component: ElementType = as
  return <Component className={clsx(styles.card, gap !== 'none' && styles[`gap-${gap}`])} {...props} />
}
