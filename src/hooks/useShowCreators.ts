import { useEffect, useState } from 'react'
import axios from 'axios'
import { fetchCrew } from '../api/tvmaze'

type CreatorsResult = { showId: number; names: string[] }

// Returns creator names, or null while loading or after an error.
export function useShowCreators(showId: number): string[] | null {
  const [result, setResult] = useState<CreatorsResult | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    fetchCrew(showId, controller.signal)
      .then((crew) => {
        const names = new Map<number, string>()
        for (const member of crew) {
          if (member.type === 'Creator') {
            names.set(member.person.id, member.person.name)
          }
        }
        setResult({ showId, names: [...names.values()] })
      })
      .catch((error: unknown) => {
        // A request cancelled on close is not an error.
        if (axios.isCancel(error)) return
        console.error('Failed to load show crew:', error)
      })

    return () => controller.abort()
  }, [showId])

  // A result for another show is never shown.
  return result?.showId === showId ? result.names : null
}
