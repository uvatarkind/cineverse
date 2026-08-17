import MovieGrid from '../components/MovieGrid'
import { useFavorites } from '../context/FavoritesContext'

function Favorites() {
  const { favorites } = useFavorites()

  return (
    <div className="page catalog-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Your list</p>
          <h1>Favorites</h1>
        </div>
      </header>
      <MovieGrid
        items={favorites}
        emptyMessage="No favorites yet. Star a movie or show to save it here."
      />
    </div>
  )
}

export default Favorites
