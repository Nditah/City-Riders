import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Header } from '../components/Header'
import { parkingBays, places } from '../data'
import { useStore } from '../store'
import type { ReportKind } from '../types'

export function Profile() {
  const store = useStore()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [name, setName] = useState(store.profile?.name ?? '')
  const [bike, setBike] = useState(store.profile?.bike ?? '')
  const setup = params.get('setup') === '1' || !store.profile

  return (
    <div>
      <Header back subtitle="Profile" />
      <h1 className="screen-title">{store.profile ? store.profile.name : 'Rider profile'}</h1>
      <p className="lede">Guests can browse. A profile only stores a name, bike and saved items in this prototype.</p>
      {setup ? (
        <form
          className="info-card"
          onSubmit={(event) => {
            event.preventDefault()
            store.signIn({ name: name || 'Alex Rider', bike: bike || 'Triumph Street Twin', ridingStyle: 'both' })
            store.completeOnboarding()
            if (params.get('setup') === '1') navigate('/location')
          }}
        >
          <label className="field-label" htmlFor="name">Name</label>
          <input id="name" className="field" value={name} onChange={(event) => setName(event.target.value)} placeholder="Alex Rider" />
          <label className="field-label" htmlFor="bike">Motorcycle</label>
          <input id="bike" className="field" value={bike} onChange={(event) => setBike(event.target.value)} placeholder="Triumph Street Twin" />
          <button className="solid block" style={{ marginTop: 12 }} type="submit">Save profile</button>
        </form>
      ) : (
        <div className="info-card">
          <h3>{store.profile?.bike}</h3>
          <p className="muted">Riding style: {store.profile?.ridingStyle}</p>
          <button className="ghost block" onClick={() => store.signOut()}>Sign out and continue as guest</button>
        </div>
      )}
      <div className="section-label">Your activity</div>
      <Link to="/saved" className="list-card" style={{ display: 'block', textDecoration: 'none' }}>
        <h3>Saved and RSVPs</h3>
        <div className="muted small">{store.favouriteParking.length + store.favouritePlaces.length} saved · {store.rsvps.length} events</div>
      </Link>
      <div className="info-card">
        <h3>Privacy</h3>
        <p className="small muted">Location choice: {store.locationChoice}. This mockup keeps data on this device only. A production app would support account deletion and retention rules.</p>
      </div>
      <div className="info-card">
        <h3>About this prototype</h3>
        <p className="small muted">Built to test the Birmingham-first proposition: verified parking, curated places, a parts, repairers and merchandise directory, organised rides and basic directions handoff.</p>
      </div>
    </div>
  )
}

export function Saved() {
  const store = useStore()
  const savedBays = parkingBays.filter((bay) => store.favouriteParking.includes(bay.id))
  const savedPlaces = places.filter((place) => store.favouritePlaces.includes(place.id))
  const going = store.events.filter((event) => store.rsvps.includes(event.id))

  return (
    <div>
      <Header back title="Saved" />
      <h1 className="screen-title">Saved</h1>
      <div className="section-label">Parking</div>
      {savedBays.length === 0 ? <div className="empty">No saved bays yet.</div> : savedBays.map((bay) => (
        <Link key={bay.id} to={`/park/${bay.id}`} className="list-card" style={{ display: 'block', textDecoration: 'none' }}><h3>{bay.name}</h3></Link>
      ))}
      <div className="section-label">Places</div>
      {savedPlaces.length === 0 ? <div className="empty">No saved places yet.</div> : savedPlaces.map((place) => (
        <Link key={place.id} to={`/discover/${place.id}`} className="place-card" style={{ display: 'block', textDecoration: 'none' }}><h3>{place.name}</h3></Link>
      ))}
      <div className="section-label">RSVPs</div>
      {going.length === 0 ? <div className="empty">No RSVPs yet.</div> : going.map((event) => (
        <Link key={event.id} to={`/connect/${event.id}`} className="event-card" style={{ display: 'block', textDecoration: 'none' }}><h3>{event.title}</h3></Link>
      ))}
    </div>
  )
}

export function SubmitEvent() {
  const store = useStore()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [meetingPoint, setMeetingPoint] = useState('')
  const [description, setDescription] = useState('')

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    store.submitEvent({
      id: `submitted-${Date.now()}`,
      title: title || 'Sample organiser ride',
      kind: 'ride',
      date: '2027-01-18',
      startTime: '10:00',
      endTime: '13:00',
      meetingPoint: meetingPoint || 'To be confirmed',
      area: 'Birmingham',
      organiser: store.profile?.name ?? 'Guest organiser',
      description: description || 'Submitted from the prototype organiser form.',
      visibility: 'public',
      status: 'scheduled',
      attending: 1,
      provenance: 'community',
      verifiedOn: 'Pending moderation',
      parkingIds: [],
    })
    navigate('/connect')
  }

  return (
    <div>
      <Header back title="Submit" />
      <h1 className="screen-title">Submit an event</h1>
      <p className="lede">Organiser tools stay lightweight at this stage. Every submission is held for moderation before it is treated as trusted.</p>
      <form onSubmit={onSubmit}>
        <label className="field-label" htmlFor="title">Event title</label>
        <input id="title" className="field" value={title} onChange={(event) => setTitle(event.target.value)} required />
        <label className="field-label" htmlFor="meet">Meeting point</label>
        <input id="meet" className="field" value={meetingPoint} onChange={(event) => setMeetingPoint(event.target.value)} required />
        <label className="field-label" htmlFor="desc">Description</label>
        <textarea id="desc" className="field" value={description} onChange={(event) => setDescription(event.target.value)} />
        <button className="solid block" style={{ marginTop: 16 }} type="submit">Send for moderation</button>
      </form>
    </div>
  )
}

export function Report() {
  const store = useStore()
  const navigate = useNavigate()
  const params = useParams()
  const kind = (params.kind ?? 'parking') as ReportKind
  const id = params.id ?? ''
  const [note, setNote] = useState('')

  return (
    <div>
      <Header back title="Report" />
      <h1 className="screen-title">Report a correction</h1>
      <p className="lede">Tell us if a bay, place, listing or event looks wrong. In the real product this would enter a moderation queue with an audit trail.</p>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          store.submitReport(kind, id, note)
          navigate(-1)
        }}
      >
        <label className="field-label" htmlFor="note">What should change?</label>
        <textarea id="note" className="field" value={note} onChange={(event) => setNote(event.target.value)} required placeholder="e.g. Bay is suspended, charge has changed, venue closed" />
        <button className="solid block" style={{ marginTop: 16 }} type="submit">Send report</button>
      </form>
    </div>
  )
}
