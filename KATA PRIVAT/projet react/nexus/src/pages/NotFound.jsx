import { Link } from 'react-router-dom'
import styles from './NotFound.module.css'

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.code}>404</div>
      <h1 className={styles.title}>Page introuvable</h1>
      <p className={styles.text}>
        Cette page n'existe pas ou a été déplacée dans les archives.
      </p>
      <Link to="/" className={styles.homeLink}>
        ← Retourner à l'accueil
      </Link>
    </div>
  )
}
