import { Link } from 'react-router-dom'
import { backdropUrl } from '../services/tmbApi'
import { useFavorites } from '../context/FavoritesContext'

function HeroBanner({ movie }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  if (!movie) return null

  const title = movie.title || movie.name
  const image = backdropUrl(movie.backdrop_path, 'original')
  const overview = movie.overview?.slice(0, 220)
  const path = (movie.media_type || 'movie') === 'tv' ? `/tv/${movie.id}` : `/movie/${movie.id}`
  const year = (movie.release_date || movie.first_air_date || '').slice(0, 4)
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null
  const liked = isFavorite({ ...movie, media_type: movie.media_type || 'movie' })

  return (
    <section className="hero" style={image ? { backgroundImage: `url(${image})` } : undefined}>
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="hero-badge">Featured</span>
        <h1>{title}</h1>
        <div className="hero-meta">
          {rating && (
            <span className="meta-rating">
              <span aria-hidden="true">★</span> {rating}
            </span>
          )}
          {year && <span>{year}</span>}
          <span>Movie</span>
        </div>
        <p className="hero-text">
          {overview}
          {movie.overview?.length > 220 ? '…' : ''}
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to={path}>
            <span className="btn-icon" aria-hidden="true">
              ▶
            </span>
            Play Now
          </Link>
          <Link className="btn btn-secondary" to={path}>
            Watch Trailer
          </Link>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => toggleFavorite({ ...movie, media_type: movie.media_type || 'movie' })}
          >
            {liked ? 'In Wishlist' : '+ Add Wishlist'}
          </button>
        </div>
      </div>
      <div className="hero-controls" aria-hidden="true">
        <div className="hero-dots">
          <span className="is-active" />
          <span />
          <span />
          <span />
        </div>
      </div>
    </section>
  )
}

export default HeroBanner
