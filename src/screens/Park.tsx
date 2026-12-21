import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ChargeBadge, ProvenanceBadge } from '../components/Badges'
import { Header } from '../components/Header'
import { IconHeart } from '../components/Icons'
import { MapCanvas } from '../components/MapCanvas'
import { AdvertCard, adverts } from '../components/AdvertCard'
import { mapsUrl, parkingBays } from '../data'
import { useStore } from '../store'

export function Park() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<'all' | 'free' | 'paid'>('all')
  const [view, setView] = useState<'map' | 'list'>('map')
  const [activeId, setActiveId] = useState<string>()
  const navigate = useNavigate()

  const results = useMemo(() => {
    return parkingBays.filter((bay) => {
      const haystack = `${bay.name} ${bay.street} ${bay.postcode} ${bay.area} ${bay.nearby.join(' ')}`.toLowerCase()
      const matchesQuery = haystack.includes(query.toLowerCase())
      const matchesFilter = filter === 'all' || bay.charge === filter
      return matchesQuery && matchesFilter
    })
  }, [query, filter])

  const active = results.find((bay) => bay.id === activeId) ?? results[0]

  return (
    <div>
      <Header subtitle="Park · verified bays" />
      <h1 className="screen-title">Motorcycle parking</h1>
      <p className="lede">Council bays in central Birmingham are listed for solo motorcycles. Charges and status can differ by site.</p>
      <AdvertCard advert={adverts.parkKit} />
      <input className="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search street, postcode or area" />
      <div className="toolbar" style={{ margin: '10px 0' }}>
        {(['all', 'free', 'paid'] as const).map((item) => (
          <button key={item} className={`chip ${filter === item ? 'active' : ''}`} onClick={() => setFilter(item)}>
            {item === 'all' ? 'All' : item === 'free' ? 'Free' : 'Paid'}
          </button>
        ))}
        <button className={`chip ${view === 'map' ? 'active' : ''}`} onClick={() => setView('map')}>Map</button>
        <button className={`chip ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')}>List</button>
      </div>
      {view === 'map' ? (
        <>
          <MapCanvas bays={results} activeId={active?.id} onSelect={setActiveId} />
          {active ? (
            <button className="list-card" onClick={() => navigate(`/park/${active.id}`)}>
              <div className="split">
                <h3>{active.name}</h3>
                <ChargeBadge charge={active.charge} label={active.chargeLabel} />
              </div>
              <div className="muted small"><span className="mono">{active.spaces}</span> listed spaces · {active.restriction}</div>
            </button>
          ) : null}
        </>
      ) : null}
      {(view === 'list' ? results : results.slice(0, 6)).map((bay) => (
        <Link key={bay.id} to={`/park/${bay.id}`} className="list-card" style={{ display: 'block', textDecoration: 'none' }}>
          <div className="split">
            <h3>{bay.name}</h3>
            <ChargeBadge charge={bay.charge} label={bay.chargeLabel} />
          </div>
          <div className="muted small">{bay.area} · <span className="mono">{bay.postcode}</span> · <span className="mono">{bay.spaces}</span> spaces</div>
          <div className="meta-row" style={{ marginTop: 8 }}>
            <ProvenanceBadge value={bay.provenance} />
            <span className="small muted">Checked <span className="mono">{bay.verifiedOn}</span></span>
          </div>
        </Link>
      ))}
      {results.length === 0 ? <div className="empty">No bays match that search. Try Jewellery Quarter or B3.</div> : null}
    </div>
  )
}

export function ParkingDetail() {
  const { id } = useParams()
  const bay = parkingBays.find((item) => item.id === id)
  const store = useStore()
  const navigate = useNavigate()

  if (!bay) return <div className="empty">That bay is not in the sample set.</div>
  const saved = store.favouriteParking.includes(bay.id)

  return (
    <div>
      <Header back title="Parking" />
      <div className="detail-hero">
        <ProvenanceBadge value={bay.provenance} />
        <h1>{bay.name}</h1>
        <div>{bay.street}, <span className="mono">{bay.postcode}</span></div>
      </div>
      <div className="meta-row" style={{ marginBottom: 12 }}>
        <ChargeBadge charge={bay.charge} label={bay.chargeLabel} />
        <span className="badge proto"><span className="mono">{bay.spaces}</span> listed spaces</span>
      </div>
      <dl className="kv info-card">
        <dt>Restriction</dt><dd>{bay.restriction}</dd>
        <dt>Hours</dt><dd>{bay.hours}</dd>
        <dt>Area</dt><dd>{bay.area}</dd>
        <dt>Source</dt><dd>{bay.source}</dd>
        <dt>Last checked</dt><dd className="mono">{bay.verifiedOn}</dd>
        <dt>Nearby</dt><dd>{bay.nearby.join(', ')}</dd>
      </dl>
      {bay.notes ? <div className="notice">{bay.notes}</div> : null}
      <div className="notice safe">No live occupancy is shown. A listed space count is not a promise that a bay is free right now.</div>
      <AdvertCard advert={adverts.parkKit} />
      <div className="stack">
        <a className="solid block" style={{ display: 'grid', placeItems: 'center', textDecoration: 'none' }} href={mapsUrl(bay.lat, bay.lng, bay.name)} target="_blank" rel="noreferrer">
          Open directions
        </a>
        <button className="ghost block" onClick={() => store.toggleParkingFavourite(bay.id)}>
          <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
            <IconHeart filled={saved} /> {saved ? 'Saved' : 'Save parking'}
          </span>
        </button>
        <button className="ghost block" onClick={() => navigate(`/ride?parking=${bay.id}`)}>Plan a ride here</button>
        <button className="ghost block danger" onClick={() => navigate(`/report/parking/${bay.id}`)}>Report a correction</button>
        <a className="small muted" href={bay.sourceUrl} target="_blank" rel="noreferrer">View source listing</a>
      </div>
    </div>
  )
}
