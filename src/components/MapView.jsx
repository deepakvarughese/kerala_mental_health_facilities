import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import { TYPE_INFO } from '../constants.js'

function bedRadius(beds) {
  if (!beds || beds <= 0) return 15
  const r = 12 + Math.sqrt(beds) * 1.6
  return Math.max(15, Math.min(34, r))
}

function makeIcon(type, beds) {
  const info = TYPE_INFO[type] || { label: 'Unknown', color: '#666' }
  const size = bedRadius(beds)
  return L.divIcon({
    className: '',
    html: `<div class="facility-icon" style="width:${size}px;height:${size}px;background:${info.color};font-size:${Math.max(
      9,
      size * 0.34
    )}px;">${type}</div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  })
}

export default function MapView({ facilities }) {
  return (
    <MapContainer
      center={[10.35, 76.55]}
      zoom={8}
      minZoom={6}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {facilities.map((f, i) => {
        const info = TYPE_INFO[f.type] || { label: 'Unknown type', color: '#666' }
        return (
          <Marker
            key={`${f.name}-${i}`}
            position={[f.lat, f.lon]}
            icon={makeIcon(f.type, f.beds)}
          >
            <Popup maxWidth={260}>
              <div className="popup-name">{f.name}</div>
              <div className="popup-row">
                <span className="k">District:</span> {f.district}
              </div>
              <div className="popup-row">
                <span className="k">Beds:</span> {f.beds != null ? f.beds : 'N/A'}
              </div>
              <span className="popup-type-chip" style={{ background: info.color }}>
                {info.label}
              </span>
            </Popup>
          </Marker>
        )
      })}
    </MapContainer>
  )
}
