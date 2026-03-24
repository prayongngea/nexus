import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useWikipediaFeatured } from '../hooks/useWikipedia'
import ArticleCard from '../components/ArticleCard'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'
import styles from './Home.module.css'

const TOPICS = [
  { label: 'Sciences', query: 'physique quantique' },
  { label: 'Histoire', query: 'révolution française' },
  { label: 'Philosophie', query: 'philosophie antique' },
  { label: 'Art', query: 'peinture renaissance' },
  { label: 'Géographie', query: 'géographie monde' },
  { label: 'Technologie', query: 'intelligence artificielle' },
  { label: 'Littérature', query: 'littérature classique' },
  { label: 'Astronomie', query: 'astronomie cosmos' },
]

export default function Home() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const { featured, loading, error } = useWikipediaFeatured()

  const handleSearch = (e) => {
    e.preventDefault()
    const q = search.trim()
    if (q) navigate(`/explorer?q=${encodeURIComponent(q)}`)
  }

  const handleTopic = (query) => {
    navigate(`/explorer?q=${encodeURIComponent(query)}`)
  }

  return (
    <div className={styles.page}>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroOrb} aria-hidden="true" />
        <div className={styles.heroOrbOuter} aria-hidden="true" />

        <p className={styles.heroEyebrow}>
          <span className={styles.eyebrowLine} />
          Bienvenue dans le portail
          <span className={styles.eyebrowLine} />
        </p>

        <h1 className={styles.heroTitle}>
          Explorez le{' '}
          <em className={styles.heroAccent}>savoir humain</em>
        </h1>

        <p className={styles.heroSubtitle}>
          Nexus connecte des millions d'articles encyclopédiques
          pour vous offrir un chemin vers la connaissance.
        </p>

        <form onSubmit={handleSearch} className={styles.searchForm}>
          <div className={styles.searchBox}>
            <SearchIcon />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un sujet, un concept, un événement…"
              className={styles.searchInput}
              autoFocus
            />
            {search && (
              <button
                type="button"
                className={styles.searchClear}
                onClick={() => setSearch('')}
                aria-label="Effacer"
              >
                ×
              </button>
            )}
          </div>
          <button type="submit" className={styles.searchBtn} disabled={!search.trim()}>
            Chercher
          </button>
        </form>

        <div className={styles.topics}>
          {TOPICS.map((t) => (
            <button
              key={t.label}
              className={styles.topicChip}
              onClick={() => handleTopic(t.query)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </section>

      {/* ── Divider ── */}
      <div className={styles.divider}>
        <span className={styles.dividerText}>Découvertes du moment</span>
      </div>

      {/* ── Featured ── */}
      <section className={styles.featured}>
        {loading && <Spinner text="Sélection d'articles en cours…" />}
        {error && <ErrorMessage message={error} />}
        {!loading && !error && (
          <div className={styles.grid}>
            {featured.map((article, i) => (
              <ArticleCard
                key={article.title}
                article={article}
                style={{ animationDelay: `${i * 60}ms` }}
              />
            ))}
          </div>
        )}
      </section>

      {/* ── Stats banner ── */}
      <div className={styles.statsBanner}>
        <StatItem value="6.9M+" label="Articles Wikipédia FR" />
        <div className={styles.statsDivider} />
        <StatItem value="∞" label="Connexions possibles" />
        <div className={styles.statsDivider} />
        <StatItem value="Libre" label="Accès universel" />
      </div>
    </div>
  )
}

function StatItem({ value, label }) {
  return (
    <div className={styles.statItem}>
      <span className={styles.statValue}>{value}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  )
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
}
