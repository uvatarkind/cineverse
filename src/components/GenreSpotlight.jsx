import { Link } from 'react-router-dom'
import { backdropUrl } from '../services/tmbApi'
import { useFavorites } from '../context/FavoritesContext'

const GENRE_BACKDROPS = [
  { id: 28, name: 'Action' },
  { id: 18, name: 'Drama' },
  { id: 36, name: 'History' },
  { id: 53, name: 'Thriller' },
  { id: 35, name: 'Comedy' },
  { id: 14, name: 'Fantasy' },
]

function GenreSpotlight({ movie, genres = [] }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  if (!movie) return null

  const title = movie.title || movie.name
  const image = backdropUrl(movie.backdrop_path, 'w1280')
  const path = `/movie/${movie.id}`
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null
  const year = (movie.release_date || '').slice(0, 4)
  const liked = isFavorite({ ...movie, media_type: 'movie' })
  const tiles = (genres.length ? genres : GENRE_BACKDROPS).slice(0, 6)

  return (
    <section className="genre-spotlight" style={image ? { backgroundImage: `url(${image})` } : undefined}>
      <div className="hero-overlay" />
      <div className="genre-spotlight-content">
        <Link className="explore-pill" to="/genres">
          Explore by genre
        </Link>
        <h2>{title}</h2>
        <div className="hero-meta">
          {rating && (
            <span className="meta-rating">
              ★ {rating}
            </span>
          )}
          {year && <span>{year}</span>}
          <span>Featured</span>
        </div>
        <p className="hero-text">{movie.overview?.slice(0, 180)}{movie.overview?.length > 180 ? '…' : ''}</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to={path}>
            ▶ Play Now
          </Link>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => toggleFavorite({ ...movie, media_type: 'movie' })}
          >
            {liked ? 'In Wishlist' : '+ Add Wishlist'}
          </button>
        </div>

        <div className="genre-tiles">
          {tiles.map((genre, index) => (
            <Link
              key={genre.id}
              to={`/movies?genre=${genre.id}`}
              className={`genre-tile-card ${index === 0 ? 'is-active' : ''}`}
            >
              <span>{genre.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default GenreSpotlight
