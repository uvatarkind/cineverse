import { Link } from 'react-router-dom'

const STUDIOS = ['Netflix', 'HBO Max', 'Pixar', 'Marvel', 'Star Wars', 'Nat Geo', 'Disney+']

function StudioBar() {
  return (
    <section className="studio-bar" aria-label="Studios">
      <div className="studio-track">
        {STUDIOS.map((name) => (
          <div key={name} className="studio-pill">
            {name}
          </div>
        ))}
      </div>
    </section>
  )
}

export function SectionHeader({ title, to, linkLabel = 'See all' }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {to && (
        <Link className="see-all" to={to}>
          {linkLabel}
        </Link>
      )}
    </div>
  )
}

export default StudioBar
