import { Link } from 'react-router-dom'
import { useFavoris } from '../hooks/useFavoris'
import styles from './ArticleCard.module.css'

export default function ArticleCard({ article, style }) {
  const { isFavori, toggleFavori } = useFavoris()
  const fav = isFavori(article.title)

  const handleToggle = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavori({
      title: article.title,
      snippet: article.snippet || article.extract?.slice(0, 150) || '',
      thumbnail: article.thumbnail?.source || null,
    })
  }

  const snippet = article.snippet || article.extract?.slice(0, 200) || ''
  const thumbnail = article.thumbnail?.source || article.originalimage?.source || null

  return (
    <Link
      to={`/article/${encodeURIComponent(article.title)}`}
      className={styles.card}
      style={style}
    >
      {thumbnail && (
        <div className={styles.thumbnail}>
          <img src={thumbnail} alt={article.title} loading="lazy" />
          <div className={styles.thumbnailOverlay} />
        </div>
      )}
      <div className={styles.body}>
        <div className={styles.meta}>
          {article.type && (
            <span className={styles.type}>{article.type}</span>
          )}
          {article.wordcount && (
            <span className={styles.wordcount}>{article.wordcount.toLocaleString()} mots</span>
          )}
        </div>
        <h3 className={styles.title}>{article.title}</h3>
        {snippet && (
          <p className={styles.snippet}>{snippet}</p>
        )}
      </div>
      <button
        className={`${styles.favBtn} ${fav ? styles.favActive : ''}`}
        onClick={handleToggle}
        aria-label={fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        title={fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
      >
        <StarIcon filled={fav} />
      </button>
    </Link>
  )
}

function StarIcon({ filled }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
    </svg>
  )
}
