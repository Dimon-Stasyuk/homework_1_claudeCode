import axios from 'axios'

export const API_URL = 'https://api.tvmaze.com/shows?page=0'
export const SEARCH_URL = 'https://api.tvmaze.com/search/shows'

const SHOWS_LIMIT = 20

const SHOW_URL = 'https://api.tvmaze.com/shows'

type Broadcaster = { country: { name: string } | null } | null

export type TvShow = {
  id: number
  name: string
  premiered: string | null
  ended: string | null
  rating: { average: number | null }
  image: { medium: string; original: string } | null
  language: string | null
  genres: string[]
  summary: string | null
  network: Broadcaster
  webChannel: Broadcaster
}

export type CrewMember = {
  type: string
  person: { id: number; name: string }
}

export type ShowSearchResult = {
  score: number
  show: TvShow
}

// axios rejects any status outside 200–299 (default validateStatus),
// so 4xx/5xx and network errors reach the caller's catch without an extra check.
async function getArray<T>(
  url: string,
  signal: AbortSignal,
  params?: Record<string, string>,
): Promise<T[]> {
  const response = await axios.get<unknown>(url, { signal, params })
  // A 200 response with a non-JSON body (e.g. an HTML page) arrives as a string.
  if (!Array.isArray(response.data)) {
    throw new Error(
      `Unexpected TVmaze response: expected an array, got ${typeof response.data}`,
    )
  }
  return response.data as T[]
}

export async function fetchShows(signal: AbortSignal): Promise<TvShow[]> {
  const shows = await getArray<TvShow>(API_URL, signal)
  return shows.slice(0, SHOWS_LIMIT)
}

export async function searchShows(
  query: string,
  signal: AbortSignal,
): Promise<TvShow[]> {
  const results = await getArray<ShowSearchResult>(SEARCH_URL, signal, {
    q: query,
  })
  return results.map((result) => {
    // Without this check an item with no `show` would crash ShowList during render.
    if (typeof result?.show !== 'object' || result.show === null) {
      throw new Error('Unexpected TVmaze search response: item without show')
    }
    return result.show
  })
}

export async function fetchCrew(
  showId: number,
  signal: AbortSignal,
): Promise<CrewMember[]> {
  return getArray<CrewMember>(`${SHOW_URL}/${showId}/crew`, signal)
}
