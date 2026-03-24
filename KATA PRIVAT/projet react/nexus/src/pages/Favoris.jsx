import { Link } from 'react-router-dom'
import { useFavoris } from '../hooks/useFavoris'
import ArticleCard from '../components/ArticleCard'
import styles from './Favoris.module.css'

export default function Favoris() {
  const { favoris, removeFavori } = useFavoris()

  return (
    <div className={styles.page}>
      {/* ── Header ── */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>
            <em className={styles.titleAccent}>Favoris</em>
          </h1>
          <p className={styles.subtitle}>
            Votre bibliothèque personnelle — conservée entre les sessions
          </p>
        </div>
        {favoris.length > 0 && (
          <div className={styles.counter}>
            <span className={styles.counterNum}>{favoris.length}</span>
            <span className={styles.counterLabel}>article{favoris.length > 1 ? 's' : ''}</span>
          </div>
        )}
      </div>

      {/* ── Empty ── */}
      {favoris.length === 0 && (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>
            <StarIcon />
          </div>
          <h2 className={styles.emptyTitle}>Votre bibliothèque est vide</h2>
          <p className={styles.emptyText}>
            Explorez le savoir et ajoutez des articles à vos favoris pour les retrouver ici.
          </p>
          <Link to="/explorer" className={styles.exploreLink}>
            Commencer à explorer →
          </Link>
        </div>
      )}

      {/* ── Grid ── */}
      {favoris.length > 0 && (
        <div className={styles.grid}>
          {favoris.map((article, i) => (
            <ArticleCard
              key={article.title}
              article={article}
              style={{ animationDelay: `${i * 50}ms` }}
            />
          ))}
        </div>
      )}

      {/* ── Info bar ── */}
      {favoris.length > 0 && (
        <div className={styles.infoBar}>
          <span className={styles.infoText}>
            💾 Vos favoris sont sauvegardés localement dans votre navigateur.
          </span>
        </div>
      )}
    </div>
  )
}

function StarIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1">
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
    </svg>
  )
}
