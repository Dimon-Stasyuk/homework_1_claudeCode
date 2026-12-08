import { useEffect, useId, useRef, useState } from 'react'
import type { TvShow } from '../api/tvmaze'
import { useShowCreators } from '../hooks/useShowCreators'
import { htmlToText } from '../utils/htmlToText'
import styles from './ShowModal.module.css'

type Props = {
  show: TvShow
  onClose: () => void
}

// null for missing, blank or whitespace-only text, so its row is not rendered.
function textOrNull(value: string | null | undefined): string | null {
  const trimmed = value?.trim()
  return trimmed ? trimmed : null
}

function formatYears(premiered: string | null, ended: string | null) {
  const start = textOrNull(premiered)?.slice(0, 4)
  // Without a start year the row is hidden, so an end year is never
  // mistaken for the premiere year.
  if (!start) return null
  const end = textOrNull(ended)?.slice(0, 4)
  // A show that started and ended in the same year shows one year.
  return end && end !== start ? `${start}–${end}` : start
}

export function ShowModal({ show, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pressedOnBackdrop = useRef(false)
  const titleId = useId()
  const [imageFailed, setImageFailed] = useState(false)
  const creators = useShowCreators(show.id)

  useEffect(() => {
    const dialog = dialogRef.current
    // StrictMode runs this effect twice; showModal() on an open dialog throws.
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  // The page under the dialog must not scroll. `scrollbar-gutter: stable` in
  // index.css keeps the page width when the scrollbar disappears.
  useEffect(() => {
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
    }
  }, [])

  const posterUrl = show.image?.original
  const rating = show.rating?.average ?? null
  const genres = (show.genres ?? []).filter((genre) => textOrNull(genre))
  const summary = show.summary ? textOrNull(htmlToText(show.summary)) : null
  const rows = [
    { label: 'Роки', value: formatYears(show.premiered, show.ended) },
    { label: 'Мова', value: textOrNull(show.language) },
    {
      label: 'Країна',
      value:
        textOrNull(show.network?.country?.name) ??
        textOrNull(show.webChannel?.country?.name),
    },
    {
      label: 'Творці',
      value: creators && creators.length > 0 ? creators.join(', ') : null,
    },
  ].filter((row) => row.value !== null)

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      // Fires for Esc, the close button and a backdrop click.
      onClose={onClose}
      // The dialog has no padding, so only a backdrop click targets it.
      // Both press and release must be there: a text selection that ends
      // outside the window does not close it.
      onMouseDown={(event) => {
        pressedOnBackdrop.current = event.target === event.currentTarget
      }}
      onClick={(event) => {
        if (pressedOnBackdrop.current && event.target === event.currentTarget) {
          event.currentTarget.close()
        }
      }}
    >
      <div className={styles.layout}>
        {/* First in the DOM, so Tab starts here; positioned top right. */}
        <button
          type="button"
          className={styles.close}
          aria-label="Закрити"
          onClick={() => dialogRef.current?.close()}
        >
          {/* An SVG cross is centred exactly, unlike the "×" glyph. */}
          <svg
            className={styles.closeIcon}
            viewBox="0 0 16 16"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M3 3l10 10M13 3L3 13" />
          </svg>
        </button>

        <div className={styles.posterFrame}>
          {posterUrl && !imageFailed ? (
            <>
              {/* Narrow screens only: the same poster, enlarged and blurred,
                  fills the band around the whole poster. Same URL, so the
                  browser loads it once. */}
              <img
                className={styles.posterBackdrop}
                src={posterUrl}
                alt=""
                aria-hidden="true"
              />
              <img
                className={styles.poster}
                src={posterUrl}
                alt={show.name}
                onError={() => setImageFailed(true)}
              />
            </>
          ) : (
            <div className={`${styles.poster} ${styles.posterPlaceholder}`}>
              Немає постера
            </div>
          )}
        </div>

        <div className={styles.details}>
          {/* Title and tags together: on narrow screens they sit to the right
              of the poster thumbnail. */}
          <div className={styles.heading}>
            <h2 id={titleId} className={styles.title}>
              {show.name}
            </h2>

            {(rating !== null || genres.length > 0) && (
              <div className={styles.tags}>
                {rating !== null && (
                  <span className={styles.badge}>
                    <span aria-hidden="true">★</span> {rating.toFixed(1)}
                  </span>
                )}
                {genres.map((genre) => (
                  <span key={genre} className={styles.genre}>
                    {genre}
                  </span>
                ))}
              </div>
            )}
          </div>

          {rows.length > 0 && (
            <dl className={styles.facts}>
              {rows.map((row) => (
                <div key={row.label} className={styles.fact}>
                  <dt className={styles.label}>{row.label}</dt>
                  <dd className={styles.value}>{row.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {/* Only the summary scrolls; everything above it stays in place. */}
          {summary && <p className={styles.summary}>{summary}</p>}
        </div>
      </div>
    </dialog>
  )
}
