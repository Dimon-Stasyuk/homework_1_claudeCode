import { useEffect, useState } from 'react'
import axios from 'axios'
import { fetchShows, type TvShow } from '../api/tvmaze'

type ShowsState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; shows: TvShow[] }

export function useShows(): ShowsState {
  const [state, setState] = useState<ShowsState>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()

    fetchShows(controller.signal)
      .then((shows) => setState({ status: 'success', shows }))
      .catch((error: unknown) => {
        // A cancelled request (unmount, StrictMode re-run) is not an error.
        if (axios.isCancel(error)) return
        // Technical details go to the console; the page shows a user-friendly message.
        console.error('Failed to load TV shows:', error)
        setState({ status: 'error' })
      })

    return () => controller.abort()
  }, [])

  return state
}
