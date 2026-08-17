import HeroBanner from '../components/HeroBanner'
import StudioBar, { SectionHeader } from '../components/StudioBar'
import {
  MediaRow,
  PosterCard,
  ContinueCard,
  RankedCard,
  progressFor,
} from '../components/MediaRow'
import GenreSpotlight from '../components/GenreSpotlight'
import LoadingSpinner from '../components/LoadingSpinner'
import ApiKeyNotice from '../components/ApiKeyNotice'
import useFetchMovies from '../hooks/useFetchMovies'
import { useFavorites } from '../context/FavoritesContext'
import {
  getTrending,
  getPopularMovies,
  getTopRatedMovies,
  getNowPlaying,
  getMovieGenres,
  hasApiKey,
} from '../services/tmbApi'

function Home() {
  const { favorites } = useFavorites()
  const trending = useFetchMovies(() => getTrending('movie', 'week'), [])
  const popular = useFetchMovies(() => getPopularMovies(), [])
  const topRated = useFetchMovies(() => getTopRatedMovies(), [])
  const nowPlaying = useFetchMovies(() => getNowPlaying(), [])
  const genres = useFetchMovies(() => getMovieGenres(), [])

  if (!hasApiKey()) return <ApiKeyNotice />

  const heroMovie = trending.data?.results?.[0]
  const continueItems = popular.data?.results?.slice(0, 10) || []
  const rankedItems = trending.data?.results?.slice(0, 8) || []
  const justRelease = nowPlaying.data?.results?.slice(0, 12) || []
  const likes = topRated.data?.results?.slice(0, 12) || []
  const spotlight = popular.data?.results?.[1] || popular.data?.results?.[0]
  const watchlist = favorites.length ? favorites : justRelease.slice(0, 8)

  const loading = trending.loading || popular.loading || topRated.loading || nowPlaying.loading
  const error = trending.error || popular.error || topRated.error || nowPlaying.error

  if (loading && !heroMovie) return <LoadingSpinner label="Loading CineVerse..." />
  if (error) return <p className="error-state">{error}</p>

  return (
    <div className="home-page">
      <HeroBanner movie={heroMovie} />
      <StudioBar />

      <section className="rail-section">
        <SectionHeader title="Continue Watching" />
        <MediaRow>
          {continueItems.map((movie) => (
            <ContinueCard key={movie.id} movie={movie} progress={progressFor(movie.id)} />
          ))}
        </MediaRow>
      </section>

      <section className="rail-section">
        <SectionHeader title="Popular of the week" to="/movies" />
        <MediaRow className="ranked-row">
          {rankedItems.map((movie, index) => (
            <RankedCard key={movie.id} movie={movie} rank={index + 1} />
          ))}
        </MediaRow>
      </section>

      <section className="rail-section">
        <SectionHeader title="Just Release" to="/movies" />
        <MediaRow>
          {justRelease.map((movie) => (
            <PosterCard key={movie.id} movie={movie} />
          ))}
        </MediaRow>
      </section>

      <section className="rail-section">
        <SectionHeader title="Your Watchlist" to="/favorites" />
        <MediaRow>
          {watchlist.map((movie) => (
            <PosterCard key={`${movie.media_type || 'movie'}-${movie.id}`} movie={movie} />
          ))}
        </MediaRow>
      </section>

      <section className="rail-section">
        <SectionHeader title="Your Likes" to="/movies" />
        <MediaRow>
          {likes.map((movie) => (
            <PosterCard key={movie.id} movie={movie} />
          ))}
        </MediaRow>
      </section>

      <GenreSpotlight movie={spotlight} genres={genres.data?.genres} />
    </div>
  )
}

export default Home
