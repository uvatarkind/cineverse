import MovieGrid from '../components/MovieGrid'
import LoadingSpinner from '../components/LoadingSpinner'
import ApiKeyNotice from '../components/ApiKeyNotice'
import useFetchMovies from '../hooks/useFetchMovies'
import { getPopularTv, getTrendingTv, hasApiKey } from '../services/tmbApi'

function TvShows() {
  const trending = useFetchMovies(() => getTrendingTv('week'), [])
  const popular = useFetchMovies(() => getPopularTv(), [])

  if (!hasApiKey()) return <ApiKeyNotice />
  if (trending.loading || popular.loading) return <LoadingSpinner label="Loading TV shows..." />
  if (trending.error || popular.error) {
    return <p className="error-state">{trending.error || popular.error}</p>
  }

  return (
    <div className="page catalog-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Television</p>
          <h1>TV Shows</h1>
        </div>
      </header>

      <section className="rail-section">
        <div className="section-heading">
          <h2>Trending</h2>
        </div>
        <MovieGrid items={trending.data?.results} mediaType="tv" />
      </section>

      <section className="rail-section">
        <div className="section-heading">
          <h2>Popular</h2>
        </div>
        <MovieGrid items={popular.data?.results} mediaType="tv" />
      </section>
    </div>
  )
}

export default TvShows
