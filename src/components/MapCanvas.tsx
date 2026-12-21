import type { ParkingBay } from '../types'

const bounds = {
  minLat: 52.4738,
  maxLat: 52.4882,
  minLng: -1.9152,
  maxLng: -1.8868,
}

function project(lat: number, lng: number) {
  const x = ((lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 100
  const y = ((bounds.maxLat - lat) / (bounds.maxLat - bounds.minLat)) * 100
  return {
    x: Math.min(96, Math.max(4, x)),
    y: Math.min(94, Math.max(8, y)),
  }
}

type Props = {
  bays: ParkingBay[]
  activeId?: string
  onSelect: (id: string) => void
}

export function MapCanvas({ bays, activeId, onSelect }: Props) {
  return (
    <div className="map" role="img" aria-label="Stylised map of central Birmingham motorcycle parking">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <rect width="100" height="100" fill="#e7e0d0" />
        <path d="M0 0 H100 M0 20 H100 M0 40 H100 M0 60 H100 M0 80 H100 M0 100 H100" stroke="#cfc6b4" strokeWidth="0.25" />
        <path d="M0 0 V100 M20 0 V100 M40 0 V100 M60 0 V100 M80 0 V100 M100 0 V100" stroke="#cfc6b4" strokeWidth="0.25" />
        <path d="M0 62 C 18 58, 30 70, 48 64 C 66 58, 78 72, 100 66 L 100 100 L 0 100 Z" fill="#d5dcc8" />
        <path d="M8 0 C 20 18, 16 34, 28 48 C 40 62, 36 80, 30 100" stroke="#f7f3ea" strokeWidth="3.4" fill="none" />
        <path d="M8 0 C 20 18, 16 34, 28 48 C 40 62, 36 80, 30 100" stroke="#b07d48" strokeWidth="0.6" fill="none" />
        <path d="M0 38 C 22 34, 40 42, 58 36 C 74 31, 86 40, 100 34" stroke="#f7f3ea" strokeWidth="2.8" fill="none" />
        <path d="M0 38 C 22 34, 40 42, 58 36 C 74 31, 86 40, 100 34" stroke="#8c6236" strokeWidth="0.5" fill="none" />
        <path d="M62 0 C 60 20, 70 36, 66 54 C 62 72, 74 86, 78 100" stroke="#f7f3ea" strokeWidth="2.6" fill="none" />
        <path d="M62 0 C 60 20, 70 36, 66 54 C 62 72, 74 86, 78 100" stroke="#8c6236" strokeWidth="0.5" fill="none" />
        <path d="M40 18 C 52 22, 60 18, 74 24" stroke="#1b3b2b" strokeWidth="0.8" fill="none" />
        <circle cx="52" cy="46" r="7" fill="#efe8d8" stroke="#b07d48" strokeWidth="0.4" />
        <text x="46" y="48" fontSize="3.2" fill="#1b3b2b" fontFamily="Bitter, serif">JQ</text>
        <text x="60" y="62" fontSize="3.2" fill="#1b3b2b" fontFamily="Bitter, serif">Centre</text>
      </svg>
      {bays.map((bay) => {
        const point = project(bay.lat, bay.lng)
        const kind = bay.provenance === 'community' ? 'community' : bay.charge
        return (
          <button
            key={bay.id}
            className={`map-pin ${kind} ${activeId === bay.id ? 'active' : ''}`}
            style={{ left: `${point.x}%`, top: `${point.y}%` }}
            aria-label={bay.name}
            onClick={() => onSelect(bay.id)}
          />
        )
      })}
      <div className="map-legend">City centre · atlas view · not for navigation</div>
    </div>
  )
}
