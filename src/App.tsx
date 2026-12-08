import { useRef, useState } from 'react'
import type { TvShow } from './api/tvmaze'
import { ErrorMessage } from './components/ErrorMessage'
import { Loader } from './components/Loader'
import { NotFound } from './components/NotFound'
import { SearchInput } from './components/SearchInput'
import { ShowList } from './components/ShowList'
import { ShowModal } from './components/ShowModal'
import { ThemeToggle } from './components/ThemeToggle'
import { useDebouncedValue } from './hooks/useDebouncedValue'
import { useShowSearch } from './hooks/useShowSearch'
import { useShows } from './hooks/useShows'
import styles from './App.module.css'

const SEARCH_DELAY_MS = 400

function App() {
  const [query, setQuery] = useState('')
  const trimmedQuery = query.trim()
  const debouncedQuery = useDebouncedValue(trimmedQuery, SEARCH_DELAY_MS)
  const catalog = useShows()
  const search = useShowSearch(debouncedQuery)
  const [selectedShow, setSelectedShow] = useState<TvShow | null>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  function handleOpen(show: TvShow, opener: HTMLElement) {
    openerRef.current = opener
    setSelectedShow(show)
  }

  function handleClose() {
    setSelectedShow(null)
    // After a mouse click some browsers do not focus the button, so the
    // dialog cannot restore focus by itself.
    openerRef.current?.focus()
  }

  function renderCatalog() {
    if (catalog.status === 'loading') return <Loader />
    if (catalog.status === 'error') return <ErrorMessage />
    return <ShowList shows={catalog.shows} onOpen={handleOpen} />
  }

  function renderSearch() {
    // The loader shows from the first keystroke until the response arrives.
    if (trimmedQuery !== debouncedQuery || search.status === 'loading') {
      return <Loader />
    }
    if (search.status === 'error') {
      return (
        <ErrorMessage
          title="Не вдалося виконати пошук."
          details="Спробуйте ще раз або змініть запит."
        />
      )
    }
    if (search.status === 'success' && search.shows.length === 0) {
      return <NotFound query={debouncedQuery} />
    }
    if (search.status === 'success') {
      return <ShowList shows={search.shows} onOpen={handleOpen} />
    }
    return null
  }

  return (
    <>
      <header className={styles.header}>
        <div className={`${styles.container} ${styles.headerInner}`}>
          <div>
            <h1 className={styles.heading}>Каталог серіалів</h1>
            <p className={styles.subheading}>Популярні серіали з TVmaze</p>
          </div>
          <ThemeToggle />
        </div>
      </header>
      <main className={`${styles.container} ${styles.main}`}>
        <SearchInput value={query} onChange={setQuery} />
        {trimmedQuery === '' ? renderCatalog() : renderSearch()}
      </main>
      {selectedShow && (
        <ShowModal
          key={selectedShow.id}
          show={selectedShow}
          onClose={handleClose}
        />
      )}
    </>
  )
}

export default App
