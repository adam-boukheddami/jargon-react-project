import { useEffect, useId, useRef, type ReactNode } from 'react'
import styles from './Dialog.module.scss'

export interface DialogProps {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
}

export default function Dialog({ open, title, onClose, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      {open && (
        <>
          <h2 id={titleId} className={styles.title}>{title}</h2>
          <div className={styles.body}>{children}</div>
        </>
      )}
    </dialog>
  )
}
