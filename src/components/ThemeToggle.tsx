import { useTheme } from '../hooks/useTheme'
import styles from './ThemeToggle.module.css'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  // The label names the theme the button switches to.
  return (
    <button type="button" className={styles.toggle} onClick={toggleTheme}>
      <span className={styles.icon} aria-hidden="true">
        {isDark ? '☀' : '☾'}
      </span>
      {isDark ? 'Світла тема' : 'Темна тема'}
    </button>
  )
}
