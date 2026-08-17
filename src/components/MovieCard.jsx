import { Link } from 'react-router-dom'
import { posterUrl } from '../services/tmbApi'
import { useFavorites } from '../context/FavoritesContext'

function MovieCard({ movie, mediaType = 'movie' }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const title = movie.title || movie.name
  const date = movie.release_date || movie.first_air_date
  const year = date ? new Date(date).getFullYear() : '—'
  const type = movie.media_type || mediaType
  const path = type === 'tv' ? `/tv/${movie.id}` : `/movie/${movie.id}`
  const image = posterUrl(movie.poster_path, 'w342')
  const favoriteMovie = { ...movie, media_type: type }
  const liked = isFavorite(favoriteMovie)

  return (
    <article className="movie-card">
      <Link to={path} className="movie-card-link">
        <div className="poster-frame">
          {image ? (
            <img src={image} alt={title} loading="lazy" />
          ) : (
            <div className="poster-fallback">{title}</div>
          )}
          {movie.vote_average > 0 && (
            <span className="rating-badge">{movie.vote_average.toFixed(1)}</span>
          )}
        </div>
        <div className="movie-card-meta">
          <h3>{title}</h3>
          <p>{year}</p>
        </div>
      </Link>
      <button
        type="button"
        className={`favorite-btn ${liked ? 'is-active' : ''}`}
        aria-label={liked ? `Remove ${title} from favorites` : `Add ${title} to favorites`}
        onClick={() => toggleFavorite(favoriteMovie)}
      >
        {liked ? '★' : '☆'}
      </button>
    </article>
  )
}

export default MovieCard
