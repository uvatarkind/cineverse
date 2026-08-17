import { Link } from 'react-router-dom'
import LoadingSpinner from '../components/LoadingSpinner'
import ApiKeyNotice from '../components/ApiKeyNotice'
import useFetchMovies from '../hooks/useFetchMovies'
import { getMovieGenres, hasApiKey } from '../services/tmbApi'

function Genres() {
  const { data, loading, error } = useFetchMovies(() => getMovieGenres(), [])

  if (!hasApiKey()) return <ApiKeyNotice />
  if (loading) return <LoadingSpinner label="Loading genres..." />
  if (error) return <p className="error-state">{error}</p>

  return (
    <div className="page catalog-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Browse</p>
          <h1>Genres</h1>
        </div>
      </header>

      <div className="genre-grid">
        {data?.genres?.map((genre) => (
          <Link key={genre.id} className="genre-tile" to={`/movies?genre=${genre.id}`}>
            <span>{genre.name}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Genres
