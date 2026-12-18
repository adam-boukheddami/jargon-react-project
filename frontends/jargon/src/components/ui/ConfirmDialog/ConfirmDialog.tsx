import { useState, type ReactNode } from 'react'
import Alert from '../Alert/Alert'
import Button from '../Button/Button'
import Dialog from '../Dialog/Dialog'
import Row from '../Row/Row'
import Text from '../Text/Text'

export interface ConfirmDialogProps {
  open: boolean
  title: string
  confirmLabel: string
  pendingLabel?: string
  error?: string | null
  onConfirm: () => Promise<void>
  onCancel: () => void
  children: ReactNode
}

export default function ConfirmDialog({ open, title, confirmLabel, pendingLabel = 'En cours…', error, onConfirm, onCancel, children }: ConfirmDialogProps) {
  const [pending, setPending] = useState(false)

  async function confirm() {
    setPending(true)
    try {
      await onConfirm()
    } finally {
      setPending(false)
    }
  }

  return (
    <Dialog open={open} title={title} onClose={onCancel}>
      <Text>{children}</Text>
      {error && <Alert variant="error">{error}</Alert>}
      <Row justify="between">
        <Button onClick={onCancel} autoFocus>Annuler</Button>
        <Button variant="danger" disabled={pending} onClick={confirm}>{pending ? pendingLabel : confirmLabel}</Button>
      </Row>
    </Dialog>
  )
}
