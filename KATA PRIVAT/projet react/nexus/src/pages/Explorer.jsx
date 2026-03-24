import { useState, useEffect, useCallback } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { useWikipediaSearch } from '../hooks/useWikipedia'
import ArticleCard from '../components/ArticleCard'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'
import styles from './Explorer.module.css'

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}

export default function Explorer() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const initialQuery = searchParams.get('q') || ''

  const [input, setInput] = useState(initialQuery)
  const [page, setPage] = useState(1)

  const debouncedQuery = useDebounce(input, 400)
  const { results, loading, error, hasMore } = useWikipediaSearch(debouncedQuery, page)

  // Reset page when query changes
  useEffect(() => {
    setPage(1)
  }, [debouncedQuery])

  // Sync URL
  useEffect(() => {
    if (debouncedQuery.trim()) {
      setSearchParams({ q: debouncedQuery }, { replace: true })
    } else {
      setSearchParams({}, { replace: true })
    }
  }, [debouncedQuery, setSearchParams])

  const handleInput = (e) => setInput(e.target.value)

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') setInput('')
  }

  const isEmpty = !debouncedQuery.trim()
  const noResults = !loading && !error && !isEmpty && results.length === 0

  return (
    <div className={styles.page}>
      {/* ── Header ── */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h1 className={styles.title}>
            <span className={styles.titleAccent}>Explorer</span> le savoir
          </h1>
          <p className={styles.subtitle}>
            Interrogez l'encyclopédie libre en temps réel
          </p>
        </div>
      </div>

      {/* ── Search bar ── */}
      <div className={styles.searchWrap}>
        <div className={`${styles.searchBox} ${debouncedQuery ? styles.active : ''}`}>
          <span className={styles.searchIcon}>
            <SearchIcon />
          </span>
          <input
            type="text"
            value={input}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Ex : photosynthèse, guerre de Troie, Alan Turing…"
            className={styles.searchInput}
            autoFocus
            autoComplete="off"
            spellCheck="false"
          />
          {loading && (
            <span className={styles.searchSpinner}>
              <MiniSpinner />
            </span>
          )}
          {input && !loading && (
            <button
              className={styles.clearBtn}
              onClick={() => { setInput(''); setPage(1) }}
              aria-label="Effacer"
            >
              ×
            </button>
          )}
        </div>

        {debouncedQuery && !loading && results.length > 0 && (
          <p className={styles.resultCount}>
            {results.length} résultat{results.length > 1 ? 's' : ''}
            {page > 1 ? ` — Page ${page}` : ''}
          </p>
        )}
      </div>

      {/* ── States ── */}
      {isEmpty && (
        <div className={styles.emptyState}>
          <div className={styles.emptyOrb} />
          <p className={styles.emptyText}>Entrez un terme pour commencer votre exploration</p>
          <p className={styles.emptyHint}>Thèmes suggérés : cosmos, Renaissance, ADN, démocratie…</p>
        </div>
      )}

      {error && <ErrorMessage message={error} />}

      {noResults && (
        <div className={styles.noResults}>
          <p className={styles.noResultsTitle}>Aucun résultat pour «&nbsp;{debouncedQuery}&nbsp;»</p>
          <p className={styles.noResultsHint}>Essayez un terme différent ou vérifiez l'orthographe.</p>
        </div>
      )}

      {/* ── Results grid ── */}
      {!isEmpty && results.length > 0 && (
        <>
          <div className={styles.grid}>
            {results.map((article, i) => (
              <ArticleCard
                key={`${article.title}-${i}`}
                article={article}
                style={{ animationDelay: `${i * 40}ms` }}
              />
            ))}
          </div>

          {/* ── Pagination ── */}
          <div className={styles.pagination}>
            <button
              className={styles.pageBtn}
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              ← Précédent
            </button>
            <span className={styles.pageInfo}>Page {page}</span>
            <button
              className={styles.pageBtn}
              onClick={() => setPage(p => p + 1)}
              disabled={!hasMore}
            >
              Suivant →
            </button>
          </div>
        </>
      )}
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

function MiniSpinner() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round"
      style={{ animation: 'spin 0.8s linear infinite', color: 'var(--gold)' }}>
      <path d="M12 2a10 10 0 0 1 10 10" />
    </svg>
  )
}
