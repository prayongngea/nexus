import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'nexus_favoris'

export function useFavoris() {
  const [favoris, setFavoris] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favoris))
    } catch {
      // localStorage indisponible
    }
  }, [favoris])

  const addFavori = useCallback((article) => {
    setFavoris(prev => {
      if (prev.some(f => f.title === article.title)) return prev
      return [article, ...prev]
    })
  }, [])

  const removeFavori = useCallback((title) => {
    setFavoris(prev => prev.filter(f => f.title !== title))
  }, [])

  const isFavori = useCallback((title) => {
    return favoris.some(f => f.title === title)
  }, [favoris])

  const toggleFavori = useCallback((article) => {
    if (isFavori(article.title)) {
      removeFavori(article.title)
    } else {
      addFavori(article)
    }
  }, [isFavori, addFavori, removeFavori])

  return { favoris, addFavori, removeFavori, isFavori, toggleFavori }
}
