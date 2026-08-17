import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'

function IconSearch() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
      <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function IconBell() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 9a6 6 0 0 1 12 0c0 7 3 7 3 7H3s3 0 3-7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M10 19a2 2 0 0 0 4 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const isHome = location.pathname === '/'

  return (
    <header className={`site-header ${isHome ? 'site-header--overlay' : ''}`}>
      <nav className="navbar">
        <NavLink to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-icon" aria-hidden="true" />
          <span className="brand-mark">CineVerse</span>
        </NavLink>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`navbar-panel ${menuOpen ? 'is-open' : ''}`}>
          <div className="navbar-links">
            <NavLink to="/" end onClick={() => setMenuOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/movies" onClick={() => setMenuOpen(false)}>
              Discover
            </NavLink>
            <NavLink to="/movies" onClick={() => setMenuOpen(false)}>
              New release
            </NavLink>
            <NavLink to="/genres" onClick={() => setMenuOpen(false)}>
              Genres
            </NavLink>
            <NavLink to="/favorites" onClick={() => setMenuOpen(false)}>
              Watchlist
            </NavLink>
          </div>

          <div className="navbar-tools">
            <button
              type="button"
              className="icon-btn"
              aria-label="Search"
              onClick={() => {
                setMenuOpen(false)
                navigate('/movies')
              }}
            >
              <IconSearch />
            </button>
            <button type="button" className="icon-btn" aria-label="Notifications">
              <IconBell />
            </button>
            <div className="avatar" aria-hidden="true">
              CV
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
