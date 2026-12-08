import styles from './ErrorMessage.module.css'

type Props = {
  title?: string
  details?: string
}

export function ErrorMessage({
  title = 'Не вдалося завантажити серіали.',
  details = "Перевірте з'єднання з інтернетом і оновіть сторінку.",
}: Props) {
  return (
    <div className={styles.error} role="alert">
      <p className={styles.title}>{title}</p>
      <p className={styles.details}>{details}</p>
    </div>
  )
}
