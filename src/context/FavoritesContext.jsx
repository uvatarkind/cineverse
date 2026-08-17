import { createContext, useContext, useEffect, useState } from 'react'

const FavoritesContext = createContext(null)
const STORAGE_KEY = 'cineverse-favorites'

function favoriteKey(movie) {
  return `${movie.media_type || 'movie'}-${movie.id}`
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  function isFavorite(movieOrId, mediaType = 'movie') {
    const key =
      typeof movieOrId === 'object'
        ? favoriteKey(movieOrId)
        : `${mediaType}-${movieOrId}`
    return favorites.some((movie) => favoriteKey(movie) === key)
  }

  function toggleFavorite(movie) {
    const key = favoriteKey(movie)
    setFavorites((current) => {
      if (current.some((item) => favoriteKey(item) === key)) {
        return current.filter((item) => favoriteKey(item) !== key)
      }
      return [
        ...current,
        {
          id: movie.id,
          title: movie.title || movie.name,
          poster_path: movie.poster_path,
          vote_average: movie.vote_average,
          release_date: movie.release_date || movie.first_air_date,
          media_type: movie.media_type || 'movie',
        },
      ]
    })
  }

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider')
  }
  return context
}
