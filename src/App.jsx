import { useMemo, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import MapView from './components/MapView.jsx'
import { FACILITIES } from './data/facilities.js'
import { TYPE_INFO } from './constants.js'

export default function App() {
  const [search, setSearch] = useState('')
  const [district, setDistrict] = useState('')
  const [activeTypes, setActiveTypes] = useState(new Set(Object.keys(TYPE_INFO)))

  const districts = useMemo(
    () => Array.from(new Set(FACILITIES.map((f) => f.district))).sort(),
    []
  )

  const typeCounts = useMemo(() => {
    const counts = {}
    FACILITIES.forEach((f) => {
      counts[f.type] = (counts[f.type] || 0) + 1
    })
    return counts
  }, [])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return FACILITIES.filter((f) => {
      if (!activeTypes.has(f.type)) return false
      if (district && f.district !== district) return false
      if (q && !f.name.toLowerCase().includes(q)) return false
      return true
    })
  }, [search, district, activeTypes])

  const bedTotal = useMemo(
    () => filtered.reduce((sum, f) => sum + (f.beds || 0), 0),
    [filtered]
  )

  function toggleType(type) {
    setActiveTypes((prev) => {
      const next = new Set(prev)
      if (next.has(type)) {
        next.delete(type)
      } else {
        next.add(type)
      }
      return next
    })
  }

  return (
    <div id="app">
      <Sidebar
        search={search}
        onSearchChange={setSearch}
        district={district}
        onDistrictChange={setDistrict}
        districts={districts}
        shownCount={filtered.length}
        bedTotal={bedTotal}
        typeCounts={typeCounts}
        activeTypes={activeTypes}
        onToggleType={toggleType}
      />
      <div id="map-wrap">
        <MapView facilities={filtered} />
      </div>
    </div>
  )
}
