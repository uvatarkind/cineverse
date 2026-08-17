function ApiKeyNotice() {
  return (
    <div className="api-notice">
      <h2>Add your TMDB API key</h2>
      <p>
        Create a <code>.env</code> file in the project root with{' '}
        <code>VITE_TMDB_API_KEY=your_key</code>, then restart the dev server.
      </p>
      <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noreferrer">
        Get a free key from TMDB
      </a>
    </div>
  )
}

export default ApiKeyNotice
