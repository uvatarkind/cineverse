import { useParams, Link } from 'react-router-dom'
import LoadingSpinner from '../components/LoadingSpinner'
import ApiKeyNotice from '../components/ApiKeyNotice'
import useFetchMovies from '../hooks/useFetchMovies'
import { useFavorites } from '../context/FavoritesContext'
import { backdropUrl, getTvDetails, hasApiKey, posterUrl } from '../services/tmbApi'

function TvDetails() {
  const { id } = useParams()
  const { isFavorite, toggleFavorite } = useFavorites()
  const { data: show, loading, error } = useFetchMovies(() => getTvDetails(id), [id])

  if (!hasApiKey()) return <ApiKeyNotice />
  if (loading) return <LoadingSpinner label="Loading show..." />
  if (error) return <p className="error-state">{error}</p>
  if (!show) return null

  const backdrop = backdropUrl(show.backdrop_path, 'w1280')
  const poster = posterUrl(show.poster_path, 'w500')
  const trailer = show.videos?.results?.find(
    (video) => video.type === 'Trailer' && video.site === 'YouTube',
  )
  const cast = show.credits?.cast?.slice(0, 8) || []
  const liked = isFavorite({ ...show, media_type: 'tv' })

  return (
    <div className="page details-page">
      <section
        className="details-hero"
        style={backdrop ? { backgroundImage: `url(${backdrop})` } : undefined}
      >
        <div className="hero-overlay" />
        <div className="details-hero-content">
          <Link to="/tv-shows" className="back-link">
            ← Back to TV shows
          </Link>
          <div className="details-layout">
            <div className="details-poster">
              {poster ? <img src={poster} alt={show.name} /> : <div className="poster-fallback">{show.name}</div>}
            </div>
            <div className="details-copy">
              <p className="eyebrow">Series</p>
              <h1>{show.name}</h1>
              <p className="details-meta">
                {show.first_air_date?.slice(0, 4) || 'TBA'}
                {show.number_of_seasons ? ` · ${show.number_of_seasons} seasons` : ''}
                {show.vote_average ? ` · ★ ${show.vote_average.toFixed(1)}` : ''}
              </p>
              <p className="details-overview">{show.overview || 'No overview available.'}</p>
              <div className="hero-actions">
                <button
                  type="button"
                  className={`btn ${liked ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => toggleFavorite({ ...show, title: show.name, media_type: 'tv' })}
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

export default TvDetails
