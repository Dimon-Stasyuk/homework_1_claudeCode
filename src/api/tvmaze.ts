import axios from 'axios'

export const API_URL = 'https://api.tvmaze.com/shows?page=0'

const SHOWS_LIMIT = 20

export type TvShow = {
  id: number
  name: string
  premiered: string | null
  rating: { average: number | null }
  image: { medium: string; original: string } | null
}

// axios rejects any status outside 200–299 (default validateStatus),
// so 4xx/5xx and network errors reach the caller's catch without an extra check.
export async function fetchShows(signal: AbortSignal): Promise<TvShow[]> {
  const response = await axios.get<unknown>(API_URL, { signal })
  // A 200 response with a non-JSON body (e.g. an HTML page) arrives as a string.
  if (!Array.isArray(response.data)) {
    throw new Error(
      `Unexpected TVmaze response: expected an array, got ${typeof response.data}`,
    )
  }
  return (response.data as TvShow[]).slice(0, SHOWS_LIMIT)
}
