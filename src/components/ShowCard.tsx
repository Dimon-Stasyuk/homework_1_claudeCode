import { useState } from 'react'
import type { TvShow } from '../api/tvmaze'
import styles from './ShowCard.module.css'

type Props = {
  show: TvShow
  onOpen: (show: TvShow, opener: HTMLElement) => void
}

export function ShowCard({ show, onOpen }: Props) {
  const [imageFailed, setImageFailed] = useState(false)
  const posterUrl = show.image?.medium
  const year = show.premiered ? show.premiered.slice(0, 4) : null
  const rating = show.rating?.average ?? null

  return (
    <article className={styles.card}>
      <div className={styles.posterFrame}>
        {posterUrl && !imageFailed ? (
          <img
            className={styles.poster}
            src={posterUrl}
            alt={show.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className={`${styles.poster} ${styles.posterPlaceholder}`}>
            Немає постера
          </div>
        )}
      </div>
      <div className={styles.body}>
        <h2 className={styles.title} title={show.name}>
          {/* The button's ::after covers the whole card, so a click anywhere
              on the card opens the details, and Tab/Enter work natively. */}
          <button
            type="button"
            className={styles.open}
            onClick={(event) => onOpen(show, event.currentTarget)}
          >
            <span className={styles.titleText}>{show.name}</span>
          </button>
        </h2>
        <div className={styles.meta}>
          <span className={year ? styles.year : styles.missing}>
            {year ?? 'Рік невідомий'}
          </span>
          {rating !== null ? (
            <span className={styles.badge}>
              <span aria-hidden="true">★</span> {rating.toFixed(1)}
            </span>
          ) : (
            <span className={`${styles.badge} ${styles.badgeMissing}`}>
              Немає рейтингу
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
