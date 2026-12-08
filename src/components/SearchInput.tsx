import styles from './SearchInput.module.css'

type Props = {
  value: string
  onChange: (value: string) => void
}

export function SearchInput({ value, onChange }: Props) {
  return (
    <div className={styles.search}>
      <label htmlFor="show-search" className={styles.label}>
        Пошук серіалу за назвою
      </label>
      <input
        id="show-search"
        type="search"
        className={styles.input}
        placeholder="Пошук за назвою…"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
