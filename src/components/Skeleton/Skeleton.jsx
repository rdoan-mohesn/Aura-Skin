import './Skeleton.css'

export default function Skeleton() {
  return (
    <section className="skeleton" aria-busy="true" aria-live="polite" aria-label="Loading content">
      <div className="skeleton__hero">
        <div className="skeleton__copy">
          <span className="skeleton-line skeleton-line--label" />
          <span className="skeleton-line skeleton-line--title" />
          <span className="skeleton-line skeleton-line--title skeleton-line--short" />
          <span className="skeleton-line skeleton-line--text" />
          <span className="skeleton-line skeleton-line--text skeleton-line--mid" />
          <div className="skeleton__actions">
            <span className="skeleton-chip" />
            <span className="skeleton-chip skeleton-chip--ghost" />
          </div>
        </div>
        <div className="skeleton__stage">
          <span className="skeleton-portrait skeleton-portrait--left" />
          <span className="skeleton-portrait skeleton-portrait--center" />
          <span className="skeleton-portrait skeleton-portrait--right" />
        </div>
      </div>

      <div className="skeleton__shelf">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="skeleton-card">
            <span className="skeleton-portrait skeleton-portrait--card" />
            <span className="skeleton-line skeleton-line--label" />
            <span className="skeleton-line skeleton-line--name" />
            <span className="skeleton-line skeleton-line--price" />
          </div>
        ))}
      </div>
    </section>
  )
}
