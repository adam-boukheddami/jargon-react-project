import { useEffect, useState, type DependencyList } from 'react'
import { errorMessage } from '../api'

export interface Resource<T> {
  data: T | null
  error: string | null
  reload: () => void
  setData: (data: T) => void
}

export function useResource<T>(load: () => Promise<T>, deps: DependencyList): Resource<T> {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let stale = false
    setError(null)
    load()
      .then((loaded) => { if (!stale) setData(loaded) })
      .catch((e) => { if (!stale) setError(errorMessage(e)) })
    return () => { stale = true }
  }, [...deps, attempt])

  return { data, error, reload: () => setAttempt((n) => n + 1), setData }
}
