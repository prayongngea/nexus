import { useState, useEffect } from 'react'

const BASE = 'https://fr.wikipedia.org/api/rest_v1'
const API = 'https://fr.wikipedia.org/w/api.php'

export function useWikipediaSearch(query, page = 1) {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [hasMore, setHasMore] = useState(false)

  useEffect(() => {
    if (!query || query.trim().length < 2) {
      setResults([])
      return
    }

    const controller = new AbortController()
    const limit = 12
    const offset = (page - 1) * limit

    setLoading(true)
    setError(null)

    const url = new URL(API)
    url.searchParams.set('action', 'query')
    url.searchParams.set('list', 'search')
    url.searchParams.set('srsearch', query)
    url.searchParams.set('srlimit', limit + 1)
    url.searchParams.set('sroffset', offset)
    url.searchParams.set('format', 'json')
    url.searchParams.set('origin', '*')
    url.searchParams.set('utf8', '')
    url.searchParams.set('srprop', 'snippet|titlesnippet|size|wordcount')

    fetch(url.toString(), { signal: controller.signal })
      .then(r => {
        if (!r.ok) throw new Error('Erreur réseau')
        return r.json()
      })
      .then(data => {
        const items = data.query?.search || []
        setHasMore(items.length > limit)
        setResults(items.slice(0, limit).map(item => ({
          title: item.title,
          snippet: item.snippet.replace(/<[^>]+>/g, ''),
          wordcount: item.wordcount,
        })))
      })
      .catch(err => {
        if (err.name !== 'AbortError') setError('Connexion impossible. Vérifiez votre réseau.')
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [query, page])

  return { results, loading, error, hasMore }
}

export function useWikipediaArticle(title) {
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!title) return

    const controller = new AbortController()
    setLoading(true)
    setError(null)
    setArticle(null)

    const decoded = decodeURIComponent(title)

    fetch(`${BASE}/page/summary/${encodeURIComponent(decoded)}`, {
      signal: controller.signal,
      headers: { 'Accept': 'application/json' },
    })
      .then(r => {
        if (!r.ok) throw new Error(`Article introuvable (${r.status})`)
        return r.json()
      })
      .then(data => setArticle(data))
      .catch(err => {
        if (err.name !== 'AbortError') setError(err.message || 'Impossible de charger cet article.')
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [title])

  return { article, loading, error }
}

export function useWikipediaFeatured() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)

    // Récupérer des articles aléatoires de qualité
    const url = new URL(API)
    url.searchParams.set('action', 'query')
    url.searchParams.set('list', 'random')
    url.searchParams.set('rnnamespace', '0')
    url.searchParams.set('rnlimit', '6')
    url.searchParams.set('format', 'json')
    url.searchParams.set('origin', '*')

    fetch(url.toString(), { signal: controller.signal })
      .then(r => r.json())
      .then(data => {
        const pages = data.query?.random || []
        return Promise.all(
          pages.map(p =>
            fetch(`${BASE}/page/summary/${encodeURIComponent(p.title)}`, {
              signal: controller.signal,
            })
              .then(r => r.ok ? r.json() : null)
              .catch(() => null)
          )
        )
      })
      .then(articles => setFeatured(articles.filter(Boolean)))
      .catch(err => {
        if (err.name !== 'AbortError') setError('Impossible de charger les articles.')
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [])

  return { featured, loading, error }
}
