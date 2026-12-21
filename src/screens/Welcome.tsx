import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store'

const slides = [
  {
    kicker: 'Birmingham first',
    title: 'Ride smarter.',
    body: 'Find trustworthy motorcycle parking with restrictions, charges, source and last checked date.',
  },
  {
    kicker: 'One journey',
    title: 'Discover more.',
    body: 'Pick a destination, check a nearby bay, then open directions in your usual maps app.',
  },
  {
    kicker: 'Meet offline',
    title: 'Connect in person.',
    body: 'Join organised rides, club meets and rider-friendly places. No private chat in this product.',
  },
]

export function Welcome() {
  const [index, setIndex] = useState(0)
  const navigate = useNavigate()
  const store = useStore()
  const slide = slides[index]

  return (
    <div className="welcome">
      <div>
        <div className="kicker">City Riders prototype</div>
        <div className="hero" style={{ marginTop: 16 }}>
          <div className="kicker">{slide.kicker}</div>
          <div className="hero-title">{slide.title}</div>
          <p>{slide.body}</p>
        </div>
        <div className="slide-dots">
          {slides.map((item, i) => (
            <span key={item.title} className={i === index ? 'on' : ''} />
          ))}
        </div>
        <p className="lede">The motorcycle companion for smarter journeys and real-world connections.</p>
        <div className="chip-row">
          <span className="chip">Park</span>
          <span className="chip">Discover</span>
          <span className="chip">Connect</span>
        </div>
      </div>
      <div className="stack">
        {index < slides.length - 1 ? (
          <button className="solid block" onClick={() => setIndex(index + 1)}>Next</button>
        ) : (
          <>
            <button
              className="solid block"
              onClick={() => {
                store.completeOnboarding()
                navigate('/location')
              }}
            >
              Continue as guest
            </button>
            <button
              className="ghost block"
              onClick={() => {
                store.completeOnboarding()
                navigate('/profile?setup=1')
              }}
            >
              Create a rider profile
            </button>
          </>
        )}
        <p className="small muted">Sample data for presentation. Always follow the signs on the street.</p>
      </div>
    </div>
  )
}

export function LocationGate() {
  const store = useStore()
  const navigate = useNavigate()

  return (
    <div className="welcome">
      <div>
        <div className="kicker">Privacy by default</div>
        <h1 className="screen-title" style={{ marginTop: 10 }}>Use your location?</h1>
        <p className="lede">
          Location helps sort nearby motorcycle parking. City Riders does not need a live trail of your ride, and you can browse by search if you decline.
        </p>
        <div className="info-card">
          <h3>What we would use</h3>
          <p className="muted">A coarse position while you search. No advertising of unproven route safety. No sale of precise location.</p>
        </div>
      </div>
      <div className="stack">
        <button
          className="solid block"
          onClick={() => {
            store.setLocationChoice('allowed')
            navigate('/home')
          }}
        >
          Allow location
        </button>
        <button
          className="ghost block"
          onClick={() => {
            store.setLocationChoice('declined')
            navigate('/home')
          }}
        >
          Search without location
        </button>
      </div>
    </div>
  )
}
