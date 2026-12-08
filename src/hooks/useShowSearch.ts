import { useEffect, useState } from 'react'
import axios from 'axios'
import { searchShows, type TvShow } from '../api/tvmaze'

type SearchState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; shows: TvShow[] }

// A finished result remembers its query, so a result for an older query
// is never shown under a newer one.
type SearchResult =
  | { query: string; status: 'error' }
  | { query: string; status: 'success'; shows: TvShow[] }

// `query` must already be debounced and trimmed.
export function useShowSearch(query: string): SearchState {
  const [result, setResult] = useState<SearchResult | null>(null)
  const [prevQuery, setPrevQuery] = useState(query)

  // Drop the old result as soon as the query changes. Otherwise, after
  // "girls" → "" → "girls", the old result for "girls" would match the new
  // query and show while the new request is still running.
  if (query !== prevQuery) {
    setPrevQuery(query)
    setResult(null)
  }

  useEffect(() => {
    if (query === '') return

    const controller = new AbortController()

    searchShows(query, controller.signal)
      .then((shows) => setResult({ query, status: 'success', shows }))
      .catch((error: unknown) => {
        // A request cancelled by a newer query or unmount is not an error.
        if (axios.isCancel(error)) return
        console.error('Failed to search TV shows:', error)
        setResult({ query, status: 'error' })
      })

    // Cancels the unfinished request when the query changes.
    return () => controller.abort()
  }, [query])

  if (query === '') return { status: 'idle' }
  if (result === null || result.query !== query) return { status: 'loading' }
  if (result.status === 'error') return { status: 'error' }
  return { status: 'success', shows: result.shows }
}
