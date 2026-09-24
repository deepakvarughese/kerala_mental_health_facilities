import Legend from './Legend.jsx'
import { TYPE_INFO } from '../constants.js'
import { MISSING_COORDS } from '../data/facilities.js'

export default function Sidebar({
  search,
  onSearchChange,
  district,
  onDistrictChange,
  districts,
  shownCount,
  bedTotal,
  typeCounts,
  activeTypes,
  onToggleType,
}) {
  return (
    <aside id="sidebar">
      <header className="brand">
        <h1>Kerala Mental Health Facilities</h1>
        <p className="sub">
          An interactive map of psychiatric, rehabilitation and de-addiction facilities
          across Kerala&rsquo;s 14 districts.
        </p>
      </header>

      <div id="sidebar-scroll">
        <section className="block">
          <h2>Find a facility</h2>
          <input
            type="search"
            placeholder="Search by name…"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <select
            style={{ marginTop: 10 }}
            value={district}
            onChange={(e) => onDistrictChange(e.target.value)}
          >
            <option value="">All districts</option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <div className="stat-row">
            <div className="stat">
              <span className="num">{shownCount}</span>
              <span className="lbl">facilities shown</span>
            </div>
            <div className="stat">
              <span className="num">{bedTotal.toLocaleString()}</span>
              <span className="lbl">total beds</span>
            </div>
          </div>
        </section>

        <Legend typeCounts={typeCounts} activeTypes={activeTypes} onToggle={onToggleType} />

        {MISSING_COORDS.length > 0 && (
          <section className="block" id="missing-block">
            <details className="missing">
              <summary>Facilities without map coordinates ({MISSING_COORDS.length})</summary>
              <ul>
                {MISSING_COORDS.map((f, i) => {
                  const info = TYPE_INFO[f.type] || { label: 'Unknown' }
                  return (
                    <li key={i}>
                      <strong>{f.name}</strong> — {f.district}, {info.label},{' '}
                      {f.beds != null ? `${f.beds} beds` : 'beds N/A'}
                    </li>
                  )
                })}
              </ul>
            </details>
          </section>
        )}
      </div>

      <footer className="credit">
        Credit: <strong>Dr Deepak Varughese</strong>, <strong>Johvana Thomas</strong> and{' '}
        <strong>Jaico Paulose</strong>.
      </footer>
    </aside>
  )
}
