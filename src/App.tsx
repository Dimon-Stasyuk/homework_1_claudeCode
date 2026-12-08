import { useState } from 'react'
import { ErrorMessage } from './components/ErrorMessage'
import { Loader } from './components/Loader'
import { NotFound } from './components/NotFound'
import { SearchInput } from './components/SearchInput'
import { ShowList } from './components/ShowList'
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

  function renderCatalog() {
    if (catalog.status === 'loading') return <Loader />
    if (catalog.status === 'error') return <ErrorMessage />
    return <ShowList shows={catalog.shows} />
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
    if (search.status === 'success') return <ShowList shows={search.shows} />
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
    </>
  )
}

export default App
