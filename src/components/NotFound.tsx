import styles from './NotFound.module.css'

type Props = {
  query: string
}

export function NotFound({ query }: Props) {
  return (
    <p className={styles.notFound} role="status">
      Нічого не знайдено за запитом «{query}»
    </p>
  )
}
