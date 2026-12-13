import { useCallback, useEffect, useState } from 'react'
import snapshot from '../data/snapshot.json'
import { errorMessage } from '../services/api'

// One in-memory cache for the whole app: each resource is requested once per
// visit no matter how many pages or components use it.
const cache = new Map()
const pending = new Map()

function load(key, fetcher) {
  if (!pending.has(key)) {
    pending.set(
      key,
      fetcher()
        .then((data) => {
          cache.set(key, data)
          return data
        })
        .finally(() => pending.delete(key)),
    )
  }
  return pending.get(key)
}

/**
 * Fetch-once data hook. If the build shipped a snapshot for this key it is
 * shown immediately and silently replaced when the live response arrives.
 */
export function useResource(key, fetcher) {
  const [state, setState] = useState(() => ({
    data: cache.get(key) ?? snapshot[key] ?? null,
    error: null,
  }))
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!key) return
    if (cache.has(key)) {
      setState({ data: cache.get(key), error: null })
      return
    }
    let active = true
    setState({ data: snapshot[key] ?? null, error: null })
    load(key, fetcher)
      .then((data) => active && setState({ data, error: null }))
      .catch((error) => {
        const notFound = error.response?.status === 404
        if (active) setState((s) => ({ data: s.data, error: s.data ? null : { notFound, message: errorMessage(error) } }))
      })
    return () => {
      active = false
    }
    // The fetcher is identified by its key.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, attempt])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])
  return { ...state, loading: !state.data && !state.error, retry }
}
