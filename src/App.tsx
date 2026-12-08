import { ErrorMessage } from './components/ErrorMessage'
import { Loader } from './components/Loader'
import { ShowList } from './components/ShowList'
import { useShows } from './hooks/useShows'
import styles from './App.module.css'

function App() {
  const state = useShows()

  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          <h1 className={styles.heading}>Каталог серіалів</h1>
          <p className={styles.subheading}>Популярні серіали з TVmaze</p>
        </div>
      </header>
      <main className={`${styles.container} ${styles.main}`}>
        {state.status === 'loading' && <Loader />}
        {state.status === 'error' && <ErrorMessage />}
        {state.status === 'success' && <ShowList shows={state.shows} />}
      </main>
    </>
  )
}

export default App
