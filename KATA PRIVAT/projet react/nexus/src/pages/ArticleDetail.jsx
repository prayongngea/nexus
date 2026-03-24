import { useParams, Link, useNavigate } from 'react-router-dom'
import { useWikipediaArticle } from '../hooks/useWikipedia'
import { useFavoris } from '../hooks/useFavoris'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'
import styles from './ArticleDetail.module.css'

export default function ArticleDetail() {
  const { title } = useParams()
  const navigate = useNavigate()
  const { article, loading, error } = useWikipediaArticle(title)
  const { isFavori, toggleFavori } = useFavoris()

  const fav = article ? isFavori(article.title) : false

  const handleToggle = () => {
    if (!article) return
    toggleFavori({
      title: article.title,
      snippet: article.extract?.slice(0, 160) || '',
      thumbnail: article.thumbnail?.source || null,
    })
  }

  const handleOpenWiki = () => {
    if (article?.content_urls?.desktop?.page) {
      window.open(article.content_urls.desktop.page, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <div className={styles.page}>
      {/* ── Back ── */}
      <button className={styles.backBtn} onClick={() => navigate(-1)}>
        <ArrowLeft />
        Retour
      </button>

      {loading && <Spinner text="Chargement de l'article…" />}
      {error && (
        <ErrorMessage
          message={error}
          onRetry={() => navigate(0)}
        />
      )}

      {article && (
        <article className={styles.article} style={{ animation: 'fadeIn 0.5s ease both' }}>
          {/* ── Hero image ── */}
          {article.originalimage?.source && (
            <div className={styles.heroImage}>
              <img
                src={article.originalimage.source}
                alt={article.title}
                loading="eager"
              />
              <div className={styles.heroOverlay} />
            </div>
          )}

          {/* ── Article header ── */}
          <div className={styles.header}>
            <div className={styles.headerMeta}>
              {article.type && (
                <span className={styles.type}>{article.type}</span>
              )}
              {article.description && (
                <span className={styles.description}>{article.description}</span>
              )}
            </div>

            <h1 className={styles.title}>{article.title}</h1>

            <div className={styles.actions}>
              <button
                className={`${styles.favBtn} ${fav ? styles.favActive : ''}`}
                onClick={handleToggle}
              >
                <StarIcon filled={fav} />
                {fav ? 'Dans les favoris' : 'Ajouter aux favoris'}
              </button>

              {article.content_urls?.desktop?.page && (
                <button className={styles.wikiBtn} onClick={handleOpenWiki}>
                  <ExternalIcon />
                  Lire sur Wikipédia
                </button>
              )}
            </div>
          </div>

          {/* ── Decorative line ── */}
          <div className={styles.separator}>
            <div className={styles.separatorLine} />
            <div className={styles.separatorDiamond} />
            <div className={styles.separatorLine} />
          </div>

          {/* ── Thumbnail + extract layout ── */}
          <div className={styles.body}>
            {article.thumbnail?.source && (
              <div className={styles.thumbnail}>
                <img
                  src={article.thumbnail.source}
                  alt={article.title}
                  loading="lazy"
                />
              </div>
            )}
            <div className={styles.extract}>
              {article.extract
                ? article.extract.split('\n').filter(Boolean).map((para, i) => (
                    <p key={i} className={styles.paragraph}>{para}</p>
                  ))
                : <p className={styles.noContent}>Aucun contenu disponible pour cet article.</p>
              }
            </div>
          </div>

          {/* ── Footer actions ── */}
          <div className={styles.footer}>
            <div className={styles.footerLeft}>
              {article.lang && (
                <span className={styles.footerMeta}>
                  <span className={styles.footerMetaLabel}>Langue :</span> {article.lang.toUpperCase()}
                </span>
              )}
              {article.timestamp && (
                <span className={styles.footerMeta}>
                  <span className={styles.footerMetaLabel}>Mis à jour :</span>{' '}
                  {new Date(article.timestamp).toLocaleDateString('fr-FR', {
                    year: 'numeric', month: 'long', day: 'numeric'
                  })}
                </span>
              )}
            </div>

            {article.content_urls?.desktop?.page && (
              <a
                href={article.content_urls.desktop.page}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.wikiLink}
              >
                Source complète sur fr.wikipedia.org →
              </a>
            )}
          </div>
        </article>
      )}
    </div>
  )
}

function ArrowLeft() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  )
}

function StarIcon({ filled }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor" strokeWidth="1.5">
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}
