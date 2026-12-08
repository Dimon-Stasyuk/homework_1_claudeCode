import type { TvShow } from '../api/tvmaze'
import { ShowCard } from './ShowCard'
import styles from './ShowList.module.css'

type Props = {
  shows: TvShow[]
}

export function ShowList({ shows }: Props) {
  return (
    <ul className={styles.grid}>
      {shows.map((show) => (
        <li key={show.id}>
          <ShowCard show={show} />
        </li>
      ))}
    </ul>
  )
}
