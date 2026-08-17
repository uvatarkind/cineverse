import MovieCard from './MovieCard'

function MovieGrid({ items, mediaType = 'movie', emptyMessage = 'Nothing to show yet.' }) {
  if (!items?.length) {
    return <p className="empty-state">{emptyMessage}</p>
  }

  return (
    <div className="movie-grid">
      {items.map((item) => (
        <MovieCard key={`${item.media_type || mediaType}-${item.id}`} movie={item} mediaType={mediaType} />
      ))}
    </div>
  )
}

export default MovieGrid
