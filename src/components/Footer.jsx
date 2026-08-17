import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <p className="footer-tagline">
          Our platform is trusted by millions & features best updated movies all around the world.
        </p>
        <div className="footer-right">
          <div className="footer-nav">
            <Link to="/">Home</Link>
            <Link to="/movies">Discover</Link>
            <Link to="/movies">Movie Release</Link>
            <Link to="/genres">Genres</Link>
            <Link to="/favorites">Watchlist</Link>
          </div>
          <div className="footer-social" aria-label="Social links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              Ig
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">
              X
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              Fb
            </a>
            <a href="https://discord.com" target="_blank" rel="noreferrer" aria-label="Discord">
              Dc
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-legal">
          <span>Privacy policy</span>
          <span>Term of service</span>
          <span>Language</span>
        </div>
        <p>© {new Date().getFullYear()} CineVerse · Data by TMDB</p>
      </div>
    </footer>
  )
}

export default Footer
