import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ProvenanceBadge } from '../components/Badges'
import { Header } from '../components/Header'
import { IconHeart } from '../components/Icons'
import { AdvertCard, adverts } from '../components/AdvertCard'
import { mapsUrl, parkingBays, places } from '../data'
import { useStore } from '../store'
import type { PlaceCategory } from '../types'

const categories: { id: 'all' | PlaceCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'cafe', label: 'Cafés' },
  { id: 'venue', label: 'Venues' },
  { id: 'service', label: 'Services' },
  { id: 'scenic', label: 'Scenic' },
  { id: 'museum', label: 'Museum' },
]

export function Discover() {
  const [category, setCategory] = useState<(typeof categories)[number]['id']>('all')
  const [query, setQuery] = useState('')
  const results = useMemo(
    () =>
      places.filter((place) => {
        const matchesCategory = category === 'all' || place.category === category
        const haystack = `${place.name} ${place.area} ${place.summary}`.toLowerCase()
        return matchesCategory && haystack.includes(query.toLowerCase())
      }),
    [category, query],
  )

  return (
    <div>
      <Header subtitle="Discover · rider places" />
      <h1 className="screen-title">Places worth the ride</h1>
      <p className="lede">Curated cafés, venues, services and stops. Each listing shows why it is useful to a rider.</p>
      <AdvertCard advert={adverts.discoverMerch} />
      <input className="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search places" />
      <div className="chip-row" style={{ margin: '10px 0 12px' }}>
        {categories.map((item) => (
          <button key={item.id} className={`chip ${category === item.id ? 'active' : ''}`} onClick={() => setCategory(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      {results.map((place) => (
        <Link key={place.id} to={`/discover/${place.id}`} className="place-card" style={{ display: 'block', textDecoration: 'none' }}>
          <h3>{place.name}</h3>
          <div className="muted small">{place.area} · {place.category}</div>
          <p className="small">{place.summary}</p>
          <ProvenanceBadge value={place.provenance} />
        </Link>
      ))}
    </div>
  )
}

export function PlaceDetail() {
  const { id } = useParams()
  const place = places.find((item) => item.id === id)
  const store = useStore()
  const navigate = useNavigate()
  if (!place) return <div className="empty">That place is not in the sample set.</div>
  const saved = store.favouritePlaces.includes(place.id)
  const nearbyBay = parkingBays.find((bay) => place.parkingHint.toLowerCase().includes(bay.name.toLowerCase().split(' ')[0] ?? ''))

  return (
    <div>
      <Header back title="Place" />
      <div className="detail-hero">
        <ProvenanceBadge value={place.provenance} />
        <h1>{place.name}</h1>
        <div>{place.address}, <span className="mono">{place.postcode}</span></div>
      </div>
      <p>{place.summary}</p>
      <dl className="kv info-card">
        <dt>Why ride here</dt><dd>{place.riderRelevance}</dd>
        <dt>Hours</dt><dd>{place.hours}</dd>
        <dt>Parking</dt><dd>{place.parkingHint}</dd>
        <dt>Source</dt><dd>{place.source}</dd>
        <dt>Last checked</dt><dd className="mono">{place.verifiedOn}</dd>
      </dl>
      <div className="stack">
        <a className="solid block" style={{ display: 'grid', placeItems: 'center', textDecoration: 'none' }} href={mapsUrl(place.lat, place.lng, place.name)} target="_blank" rel="noreferrer">
          Open directions
        </a>
        <button className="ghost block" onClick={() => store.togglePlaceFavourite(place.id)}>
          <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
            <IconHeart filled={saved} /> {saved ? 'Saved' : 'Save place'}
          </span>
        </button>
        {nearbyBay ? (
          <button className="ghost block" onClick={() => navigate(`/park/${nearbyBay.id}`)}>View nearby parking</button>
        ) : (
          <button className="ghost block" onClick={() => navigate(`/ride?place=${place.id}`)}>Plan ride and parking</button>
        )}
        <button className="ghost block danger" onClick={() => navigate(`/report/place/${place.id}`)}>Report a correction</button>
      </div>
    </div>
  )
}
