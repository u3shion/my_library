import { useCallback, useEffect, useState } from 'react'
import { ApiError, apiRequest } from '../api/books'

interface ApiResourceState<T> {
  data: T | null
  isLoading: boolean
  error: string | null
  status: number | null
  reload: () => void
}

export function useApiResource<T>(path: string | null): ApiResourceState<T> {
  const [data, setData] = useState<T | null>(null)
  const [isLoading, setIsLoading] = useState(Boolean(path))
  const [error, setError] = useState<string | null>(null)
  const [status, setStatus] = useState<number | null>(null)
  const [reloadKey, setReloadKey] = useState(0)
  const reload = useCallback(() => setReloadKey((key) => key + 1), [])

  useEffect(() => {
    if (!path) return
    const controller = new AbortController()
    queueMicrotask(() => {
      if (controller.signal.aborted) return
      setIsLoading(true)
      setError(null)
      setStatus(null)
    })

    apiRequest<T>(path, { signal: controller.signal })
      .then((result) => { if (!controller.signal.aborted) setData(result) })
      .catch((requestError: unknown) => {
        if (controller.signal.aborted) return
        setData(null)
        setError(requestError instanceof Error ? requestError.message : 'Неизвестная ошибка')
        setStatus(requestError instanceof ApiError ? requestError.status : null)
      })
      .finally(() => { if (!controller.signal.aborted) setIsLoading(false) })

    return () => controller.abort()
  }, [path, reloadKey])

  return { data, isLoading, error, status, reload }
}
