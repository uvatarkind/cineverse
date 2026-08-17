import { useParams, Link } from 'react-router-dom'
import LoadingSpinner from '../components/LoadingSpinner'
import ApiKeyNotice from '../components/ApiKeyNotice'
import useFetchMovies from '../hooks/useFetchMovies'
import { useFavorites } from '../context/FavoritesContext'
import { backdropUrl, getMovieDetails, hasApiKey, posterUrl } from '../services/tmbApi'

function MovieDetails() {
  const { id } = useParams()
  const { isFavorite, toggleFavorite } = useFavorites()
  const { data: movie, loading, error } = useFetchMovies(() => getMovieDetails(id), [id])

  if (!hasApiKey()) return <ApiKeyNotice />
  if (loading) return <LoadingSpinner label="Loading movie..." />
  if (error) return <p className="error-state">{error}</p>
  if (!movie) return null

  const backdrop = backdropUrl(movie.backdrop_path, 'w1280')
  const poster = posterUrl(movie.poster_path, 'w500')
  const trailer = movie.videos?.results?.find(
    (video) => video.type === 'Trailer' && video.site === 'YouTube',
  )
  const cast = movie.credits?.cast?.slice(0, 8) || []
  const liked = isFavorite(movie)

  return (
    <div className="page details-page">
      <section
        className="details-hero"
        style={backdrop ? { backgroundImage: `url(${backdrop})` } : undefined}
      >
        <div className="hero-overlay" />
        <div className="details-hero-content">
          <Link to="/movies" className="back-link">
            ← Back to movies
          </Link>
          <div className="details-layout">
            <div className="details-poster">
              {poster ? <img src={poster} alt={movie.title} /> : <div className="poster-fallback">{movie.title}</div>}
            </div>
            <div className="details-copy">
              <p className="eyebrow">Feature</p>
              <h1>{movie.title}</h1>
              <p className="details-meta">
                {movie.release_date?.slice(0, 4) || 'TBA'}
                {movie.runtime ? ` · ${movie.runtime} min` : ''}
                {movie.vote_average ? ` · ★ ${movie.vote_average.toFixed(1)}` : ''}
              </p>
              <div className="genre-chips">
                {movie.genres?.map((genre) => (
                  <Link key={genre.id} to={`/movies?genre=${genre.id}`}>
                    {genre.name}
                  </Link>
                ))}
              </div>
              <p className="details-overview">{movie.overview || 'No overview available.'}</p>
              <div className="hero-actions">
                <button
                  type="button"
                  className={`btn ${liked ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => toggleFavorite(movie)}
                >
                  {liked ? 'Remove favorite' : 'Add to favorites'}
                </button>
                {trailer && (
                  <a
                    className="btn btn-primary"
                    href={`https://www.youtube.com/watch?v=${trailer.key}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Watch trailer
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {cast.length > 0 && (
        <section className="rail-section">
          <div className="section-heading">
            <h2>Cast</h2>
          </div>
          <div className="cast-grid">
            {cast.map((person) => (
              <article key={person.id} className="cast-card">
                {person.profile_path ? (
                  <img src={posterUrl(person.profile_path, 'w185')} alt={person.name} loading="lazy" />
                ) : (
                  <div className="poster-fallback">{person.name}</div>
                )}
                <h3>{person.name}</h3>
                <p>{person.character}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default MovieDetails
