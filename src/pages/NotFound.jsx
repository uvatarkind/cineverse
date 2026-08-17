import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="page not-found-page">
      <p className="eyebrow">404</p>
      <h1>Scene missing</h1>
      <p>That page isn’t in the reel.</p>
      <Link className="btn btn-primary" to="/">
        Back to CineVerse
      </Link>
    </div>
  )
}

export default NotFound
