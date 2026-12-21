import { Link, useNavigate } from 'react-router-dom'
import { Header } from '../components/Header'
import { ChargeBadge, ProvenanceBadge } from '../components/Badges'
import { AdvertCard, adverts } from '../components/AdvertCard'
import { formatEventDate, parkingBays, places } from '../data'
import { useStore } from '../store'

export function Home() {
  const store = useStore()
  const navigate = useNavigate()
  const nearby = parkingBays.filter((bay) => bay.provenance === 'council').slice(0, 3)
  const nextEvent = store.events.find((event) => event.status === 'scheduled')
  const featured = places[0]

  return (
    <div>
      <Header subtitle={store.profile ? `Hello, ${store.profile.name}` : 'Guest · Birmingham'} />
      <div className="hero">
        <div className="kicker">Today in the city</div>
        <div className="hero-title">Park with less guesswork.</div>
        <p>Verified solo-motorcycle bays, then a destination or organised ride if you want one.</p>
      </div>
      <div className="home-stat">
        <div className="stat"><strong>20+</strong><span className="small muted">Central sample bays</span></div>
        <div className="stat"><strong className="mono">{store.locationChoice === 'allowed' ? 'Nearby' : 'Search'}</strong><span className="small muted">{store.locationChoice === 'allowed' ? 'Location on' : 'Location off'}</span></div>
      </div>
      <button className="solid block" onClick={() => navigate('/park')}>Find motorcycle parking</button>

      <AdvertCard advert={adverts.homeParts} />

      <div className="section-label">Nearby bays</div>
      {nearby.map((bay) => (
        <Link key={bay.id} to={`/park/${bay.id}`} className="list-card" style={{ display: 'block', textDecoration: 'none' }}>
          <div className="split">
            <h3>{bay.name}</h3>
            <ChargeBadge charge={bay.charge} label={bay.chargeLabel} />
          </div>
          <div className="muted small">{bay.street} · <span className="mono">{bay.postcode}</span></div>
          <div className="meta-row" style={{ marginTop: 8 }}>
            <ProvenanceBadge value={bay.provenance} />
            <span className="small muted">Checked <span className="mono">{bay.verifiedOn}</span></span>
          </div>
        </Link>
      ))}

      {nextEvent ? (
        <>
          <div className="section-label">Next organised meet</div>
          <Link to={`/connect/${nextEvent.id}`} className="event-card" style={{ display: 'block', textDecoration: 'none' }}>
            <h3>{nextEvent.title}</h3>
            <div className="muted small">{formatEventDate(nextEvent.date)} · <span className="mono">{nextEvent.startTime}</span> · {nextEvent.meetingPoint}</div>
          </Link>
        </>
      ) : null}

      <div className="section-label">Rider-friendly stop</div>
      <Link to={`/discover/${featured.id}`} className="place-card" style={{ display: 'block', textDecoration: 'none' }}>
        <h3>{featured.name}</h3>
        <p className="muted small">{featured.summary}</p>
      </Link>
    </div>
  )
}
