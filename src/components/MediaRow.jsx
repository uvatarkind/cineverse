import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { posterUrl, backdropUrl } from '../services/tmbApi'

function scrollRow(ref, direction) {
  if (!ref.current) return
  const amount = ref.current.clientWidth * 0.75
  ref.current.scrollBy({ left: direction * amount, behavior: 'smooth' })
}

export function MediaRow({ children, className = '' }) {
  const ref = useRef(null)

  return (
    <div className={`media-row-wrap ${className}`}>
      <button type="button" className="row-arrow row-arrow--prev" aria-label="Previous" onClick={() => scrollRow(ref, -1)}>
        ‹
      </button>
      <div className="media-row" ref={ref}>
        {children}
      </div>
      <button type="button" className="row-arrow row-arrow--next" aria-label="Next" onClick={() => scrollRow(ref, 1)}>
        ›
      </button>
    </div>
  )
}

export function PosterCard({ movie, mediaType = 'movie' }) {
  const title = movie.title || movie.name
  const type = movie.media_type || mediaType
  const path = type === 'tv' ? `/tv/${movie.id}` : `/movie/${movie.id}`
  const image = posterUrl(movie.poster_path, 'w342')

  return (
    <Link to={path} className="poster-card">
      <div className="poster-frame">
        {image ? <img src={image} alt={title} loading="lazy" /> : <div className="poster-fallback">{title}</div>}
      </div>
      <h3>{title}</h3>
    </Link>
  )
}

export function ContinueCard({ movie, progress }) {
  const title = movie.title || movie.name
  const image = backdropUrl(movie.backdrop_path, 'w780') || posterUrl(movie.poster_path, 'w500')
  const path = (movie.media_type || 'movie') === 'tv' ? `/tv/${movie.id}` : `/movie/${movie.id}`

  return (
    <Link to={path} className="continue-card">
      <div className="continue-thumb">
        {image ? <img src={image} alt={title} loading="lazy" /> : <div className="poster-fallback">{title}</div>}
        <div className="continue-progress">
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>
      <h3>{title}</h3>
    </Link>
  )
}

export function RankedCard({ movie, rank }) {
  const title = movie.title || movie.name
  const image = posterUrl(movie.poster_path, 'w185')
  const path = (movie.media_type || 'movie') === 'tv' ? `/tv/${movie.id}` : `/movie/${movie.id}`
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : '—'

  return (
    <Link to={path} className="ranked-card">
      <span className="rank-number">{rank}</span>
      <div className="ranked-poster">
        {image ? <img src={image} alt={title} loading="lazy" /> : <div className="poster-fallback">{title}</div>}
      </div>
      <div className="ranked-meta">
        <h3>{title}</h3>
        <p>
          <span className="meta-rating">★ {rating}</span>
        </p>
      </div>
    </Link>
  )
}

function fakeProgress(id) {
  return 20 + ((id * 37) % 70)
}

export function progressFor(id) {
  return fakeProgress(id)
}
