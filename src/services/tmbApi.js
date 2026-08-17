const API_BASE = 'https://api.themoviedb.org/3'
const IMAGE_BASE = 'https://image.tmdb.org/t/p'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY

export function hasApiKey() {
  return Boolean(API_KEY)
}

export function posterUrl(path, size = 'w500') {
  if (!path) return null
  return `${IMAGE_BASE}/${size}${path}`
}

export function backdropUrl(path, size = 'original') {
  if (!path) return null
  return `${IMAGE_BASE}/${size}${path}`
}

async function request(endpoint, params = {}) {
  if (!API_KEY) {
    throw new Error('Missing VITE_TMDB_API_KEY. Add it to a .env file in the project root.')
  }

  const url = new URL(`${API_BASE}${endpoint}`)
  url.searchParams.set('api_key', API_KEY)
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value)
    }
  })

  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`TMDB request failed (${response.status})`)
  }
  return response.json()
}

export function getTrending(mediaType = 'movie', timeWindow = 'week') {
  return request(`/trending/${mediaType}/${timeWindow}`)
}

export function getPopularMovies(page = 1) {
  return request('/movie/popular', { page })
}

export function getTopRatedMovies(page = 1) {
  return request('/movie/top_rated', { page })
}

export function getNowPlaying(page = 1) {
  return request('/movie/now_playing', { page })
}

export function getUpcoming(page = 1) {
  return request('/movie/upcoming', { page })
}

export function getMovieDetails(id) {
  return request(`/movie/${id}`, { append_to_response: 'credits,videos' })
}

export function getTvDetails(id) {
  return request(`/tv/${id}`, { append_to_response: 'credits,videos' })
}

export function searchMovies(query, page = 1) {
  return request('/search/movie', { query, page, include_adult: false })
}

export function getMovieGenres() {
  return request('/genre/movie/list')
}

export function discoverMovies({ page = 1, genreId, sortBy = 'popularity.desc' } = {}) {
  return request('/discover/movie', {
    page,
    with_genres: genreId,
    sort_by: sortBy,
  })
}

export function getPopularTv(page = 1) {
  return request('/tv/popular', { page })
}

export function getTrendingTv(timeWindow = 'week') {
  return request(`/trending/tv/${timeWindow}`)
}
