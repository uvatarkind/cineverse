import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import MovieGrid from '../components/MovieGrid'
import LoadingSpinner from '../components/LoadingSpinner'
import SearchBar from '../components/SearchBar'
import ApiKeyNotice from '../components/ApiKeyNotice'
import useFetchMovies from '../hooks/useFetchMovies'
import {
  discoverMovies,
  getMovieGenres,
  getPopularMovies,
  hasApiKey,
  searchMovies,
} from '../services/tmbApi'

function Movies() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const genreId = searchParams.get('genre') || ''
  const [page, setPage] = useState(1)

  const genres = useFetchMovies(() => getMovieGenres(), [])

  const list = useFetchMovies(() => {
    if (query) return searchMovies(query, page)
    if (genreId) return discoverMovies({ page, genreId })
    return getPopularMovies(page)
  }, [query, genreId, page])

  const heading = useMemo(() => {
    if (query) return `Results for “${query}”`
    if (genreId) {
      const match = genres.data?.genres?.find((g) => String(g.id) === genreId)
      return match ? match.name : 'Filtered movies'
    }
    return 'Popular movies'
  }, [query, genreId, genres.data])

  if (!hasApiKey()) return <ApiKeyNotice />

  function handleSearch(nextQuery) {
    setPage(1)
    setSearchParams({ q: nextQuery })
  }

  function handleGenreChange(event) {
    setPage(1)
    const value = event.target.value
    if (!value) {
      setSearchParams({})
      return
    }
    setSearchParams({ genre: value })
  }

  return (
    <div className="page catalog-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Catalog</p>
          <h1>{heading}</h1>
        </div>
        <div className="catalog-controls">
          <SearchBar key={query} onSearch={handleSearch} initialValue={query} />
          <label className="genre-select">
            <span>Genre</span>
            <select value={genreId} onChange={handleGenreChange}>
              <option value="">All genres</option>
              {genres.data?.genres?.map((genre) => (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>

      {list.loading ? (
        <LoadingSpinner label="Loading movies..." />
      ) : list.error ? (
        <p className="error-state">{list.error}</p>
      ) : (
        <>
          <MovieGrid items={list.data?.results} emptyMessage="No movies matched your search." />
          <div className="pagination">
            <button type="button" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
              Previous
            </button>
            <span>Page {page}</span>
            <button
              type="button"
              disabled={page >= (list.data?.total_pages || 1)}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default Movies
