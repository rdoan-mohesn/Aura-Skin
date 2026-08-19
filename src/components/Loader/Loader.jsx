import './Loader.css'

export default function Loader({ visible }) {
  if (!visible) return null

  return (
    <div className="loader" role="status" aria-live="polite" aria-label="Loading Aura Skin">
      <div className="loader__seal" aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <defs>
            <path id="loader-seal" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
          </defs>
          <circle cx="100" cy="100" r="46" />
          <text>
            <textPath href="#loader-seal">AURA SKIN · ORGANIC · SLOW BEAUTY · </textPath>
          </text>
        </svg>
      </div>
      <p>Aura Skin</p>
      <em>a quieter kind of glow</em>
      <span className="loader__bar" />
    </div>
  )
}
