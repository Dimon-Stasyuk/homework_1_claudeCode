import styles from './ErrorMessage.module.css'

export function ErrorMessage() {
  return (
    <div className={styles.error} role="alert">
      <p className={styles.title}>Не вдалося завантажити серіали.</p>
      <p className={styles.details}>
        Перевірте з'єднання з інтернетом і оновіть сторінку.
      </p>
    </div>
  )
}
