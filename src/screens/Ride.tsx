import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChargeBadge, ProvenanceBadge } from '../components/Badges'
import { Header } from '../components/Header'
import { AdvertCard, adverts } from '../components/AdvertCard'
import { destinations, distanceKm, mapsUrl, parkingBays, places } from '../data'

function formatMiles(km: number) {
  const miles = km * 0.621371
  if (miles < 0.1) return `${Math.max(1, Math.round(miles * 1760))} yd`
  return `${miles.toFixed(1)} mi`
}

export function Ride() {
  const [params] = useSearchParams()
  const presetPlace = places.find((place) => place.id === params.get('place'))
  const presetParking = parkingBays.find((bay) => bay.id === params.get('parking'))
  const [destinationId, setDestinationId] = useState(
    presetParking ? 'parking-preset' : presetPlace ? presetPlace.id : destinations[0].id,
  )
  const [custom, setCustom] = useState('')

  const destination = useMemo(() => {
    if (presetPlace && destinationId === presetPlace.id) {
      return { id: presetPlace.id, label: presetPlace.name, area: presetPlace.area, lat: presetPlace.lat, lng: presetPlace.lng }
    }
    if (presetParking && destinationId === 'parking-preset') {
      return { id: presetParking.id, label: presetParking.name, area: presetParking.area, lat: presetParking.lat, lng: presetParking.lng }
    }
    return destinations.find((item) => item.id === destinationId) ?? destinations[0]
  }, [destinationId, presetPlace, presetParking])

  const nearby = [...parkingBays]
    .map((bay) => ({ bay, km: distanceKm(destination.lat, destination.lng, bay.lat, bay.lng) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, 4)

  return (
    <div>
      <Header subtitle="Ride · plan then hand off" />
      <h1 className="screen-title">Plan a ride</h1>
      <p className="lede">Choose a destination, check motorcycle parking, then open directions in your maps app. City Riders does not claim a safest route.</p>
      <AdvertCard advert={adverts.rideParts} />
      <label className="field-label" htmlFor="destination">Destination</label>
      <select
        id="destination"
        className="select"
        value={destinationId}
        onChange={(event) => setDestinationId(event.target.value)}
      >
        {presetParking ? <option value="parking-preset">{presetParking.name}</option> : null}
        {presetPlace ? <option value={presetPlace.id}>{presetPlace.name}</option> : null}
        {destinations.map((item) => (
          <option key={item.id} value={item.id}>{item.label}</option>
        ))}
      </select>
      <label className="field-label" htmlFor="custom">Or type a place</label>
      <input id="custom" className="field" value={custom} onChange={(event) => setCustom(event.target.value)} placeholder="e.g. Colmore Row meeting" />
      <div className="notice">Glanceable planning only. Do not interact with the phone while riding. Start navigation before you set off.</div>
      <div className="section-label">Parking near {custom || destination.label}</div>
      {nearby.map(({ bay, km }) => (
        <Link key={bay.id} to={`/park/${bay.id}`} className="list-card" style={{ display: 'block', textDecoration: 'none' }}>
          <div className="split">
            <h3>{bay.name}</h3>
            <ChargeBadge charge={bay.charge} label={bay.chargeLabel} />
          </div>
          <div className="muted small"><span className="mono">{formatMiles(km)}</span> · {bay.restriction}</div>
          <div style={{ marginTop: 8 }}><ProvenanceBadge value={bay.provenance} /></div>
        </Link>
      ))}
      <a
        className="solid block"
        style={{ display: 'grid', placeItems: 'center', textDecoration: 'none', marginTop: 8 }}
        href={mapsUrl(destination.lat, destination.lng, custom || destination.label)}
        target="_blank"
        rel="noreferrer"
      >
        Open directions to destination
      </a>
    </div>
  )
}
