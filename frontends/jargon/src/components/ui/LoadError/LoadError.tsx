import Alert from '../Alert/Alert'
import Button from '../Button/Button'

export interface LoadErrorProps {
  message: string
  onRetry: () => void
}

export default function LoadError({ message, onRetry }: LoadErrorProps) {
  return (
    <Alert variant="error" action={<Button size="small" onClick={onRetry}>Réessayer</Button>}>
      {message}
    </Alert>
  )
}
