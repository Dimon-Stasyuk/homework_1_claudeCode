import type { TvShow } from '../api/tvmaze'
import { ShowCard } from './ShowCard'
import styles from './ShowList.module.css'

type Props = {
  shows: TvShow[]
  onOpen: (show: TvShow, opener: HTMLElement) => void
}

export function ShowList({ shows, onOpen }: Props) {
  return (
    <ul className={styles.grid}>
      {shows.map((show) => (
        <li key={show.id}>
          <ShowCard show={show} onOpen={onOpen} />
        </li>
      ))}
    </ul>
  )
}
