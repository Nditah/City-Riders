import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ProvenanceBadge } from '../components/Badges'
import { Header } from '../components/Header'
import { AdvertCard, adverts } from '../components/AdvertCard'
import { formatEventDate, parkingBays, places } from '../data'
import { useStore } from '../store'

export function Connect() {
  const store = useStore()
  const [kind, setKind] = useState<'all' | 'ride' | 'meet' | 'club'>('all')
  const events = useMemo(
    () => store.events.filter((event) => kind === 'all' || event.kind === kind),
    [store.events, kind],
  )

  return (
    <div>
      <Header subtitle="Connect · meet offline" />
      <h1 className="screen-title">Rides and meets</h1>
      <p className="lede">Organised rides, club listings and public events. RSVP if you plan to attend. There is no private messaging.</p>
      <AdvertCard advert={adverts.connectKit} />
      <div className="chip-row" style={{ marginBottom: 12 }}>
        {(['all', 'ride', 'meet', 'club'] as const).map((item) => (
          <button key={item} className={`chip ${kind === item ? 'active' : ''}`} onClick={() => setKind(item)}>
            {item === 'all' ? 'All' : item === 'ride' ? 'Rides' : item === 'meet' ? 'Meets' : 'Club'}
          </button>
        ))}
      </div>
      {events.map((event) => (
        <Link key={event.id} to={`/connect/${event.id}`} className="event-card" style={{ display: 'block', textDecoration: 'none' }}>
          <div className="split">
            <h3>{event.title}</h3>
            {event.status === 'cancelled' ? <span className="badge cancel">Cancelled</span> : <span className="badge proto">{event.kind}</span>}
          </div>
          <div className="muted small">{formatEventDate(event.date)} · <span className="mono">{event.startTime}</span> · {event.area}</div>
          <div className="small" style={{ marginTop: 6 }}><span className="mono">{event.attending}</span> riders interested</div>
        </Link>
      ))}
      <Link to="/submit-event" className="ghost block" style={{ display: 'grid', placeItems: 'center', textDecoration: 'none', marginTop: 8 }}>
        Submit an event
      </Link>
    </div>
  )
}

export function EventDetail() {
  const { id } = useParams()
  const store = useStore()
  const event = store.events.find((item) => item.id === id)
  const navigate = useNavigate()
  if (!event) return <div className="empty">That event is not in the sample set.</div>
  const going = store.rsvps.includes(event.id)
  const place = places.find((item) => item.id === event.placeId)
  const pending = store.submittedEvents.some((item) => item.id === event.id)

  return (
    <div>
      <Header back title="Event" />
      <div className="detail-hero">
        <ProvenanceBadge value={event.provenance} />
        <h1>{event.title}</h1>
        <div>{formatEventDate(event.date)} · <span className="mono">{event.startTime}–{event.endTime}</span></div>
      </div>
      {event.status === 'cancelled' ? <div className="notice">This event is cancelled. {event.announcement}</div> : null}
      {pending ? <div className="notice">Submitted for moderation. It is visible in this prototype so organisers can see the holding state.</div> : null}
      <dl className="kv info-card">
        <dt>Meeting point</dt><dd>{event.meetingPoint}</dd>
        <dt>Organiser</dt><dd>{event.organiser}</dd>
        <dt>Interest</dt><dd><span className="mono">{event.attending + (going ? 1 : 0)}</span> riders</dd>
        <dt>Last checked</dt><dd className="mono">{event.verifiedOn}</dd>
      </dl>
      <p>{event.description}</p>
      {event.announcement && event.status !== 'cancelled' ? (
        <div className="notice safe"><strong>Organiser announcement.</strong> {event.announcement}</div>
      ) : null}
      {event.parkingIds.length > 0 ? (
        <>
          <div className="section-label">Parking near the meet</div>
          {event.parkingIds.map((parkingId) => {
            const bay = parkingBays.find((item) => item.id === parkingId)
            if (!bay) return null
            return (
              <Link key={bay.id} to={`/park/${bay.id}`} className="list-card" style={{ display: 'block', textDecoration: 'none' }}>
                <h3>{bay.name}</h3>
                <div className="muted small">{bay.chargeLabel} · {bay.restriction}</div>
              </Link>
            )
          })}
        </>
      ) : null}
      <AdvertCard advert={adverts.connectKit} />
      <div className="stack">
        {event.status === 'scheduled' ? (
          <button className="solid block" onClick={() => store.toggleRsvp(event.id)}>
            {going ? 'Cancel RSVP' : 'RSVP to attend'}
          </button>
        ) : null}
        {place ? <button className="ghost block" onClick={() => navigate(`/discover/${place.id}`)}>View venue</button> : null}
        <button className="ghost block" onClick={() => navigate('/ride')}>Plan the journey</button>
        {event.externalUrl ? <a className="small muted" href={event.externalUrl} target="_blank" rel="noreferrer">Organiser page</a> : null}
        <button className="ghost block danger" onClick={() => navigate(`/report/event/${event.id}`)}>Report this event</button>
      </div>
    </div>
  )
}
