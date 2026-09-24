import { TYPE_INFO } from '../constants.js'

export default function Legend({ typeCounts, activeTypes, onToggle }) {
  return (
    <section className="block">
      <h2>Facility type</h2>
      <div id="legend-list">
        {Object.keys(TYPE_INFO).map((type) => {
          const info = TYPE_INFO[type]
          const isOff = !activeTypes.has(type)
          return (
            <div
              key={type}
              className={`legend-item${isOff ? ' off' : ''}`}
              onClick={() => onToggle(type)}
            >
              <div className="legend-swatch" style={{ background: info.color }}>
                {type}
              </div>
              <div className="legend-text">{info.label}</div>
              <div className="legend-count">{typeCounts[type] || 0}</div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
