import { useEffect, useRef } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { IconConnect, IconDiscover, IconHome, IconPark, IconRide } from './Icons'

const tabs = [
  { to: '/home', label: 'Home', icon: IconHome },
  { to: '/park', label: 'Park', icon: IconPark },
  { to: '/ride', label: 'Ride', icon: IconRide },
  { to: '/discover', label: 'Discover', icon: IconDiscover },
  { to: '/connect', label: 'Connect', icon: IconConnect },
]

const demoSteps = [
  { to: '/', label: 'Welcome and guest entry' },
  { to: '/home', label: 'Home: parking, advert, event' },
  { to: '/park', label: 'Park map, search and filters' },
  { to: '/park/snow-hill', label: 'Snow Hill paid-bay example' },
  { to: '/park/waterloo-street', label: 'Verified free council bay' },
  { to: '/ride', label: 'Destination to parking to maps' },
  { to: '/discover/mann-cave', label: 'Rider-friendly destination' },
  { to: '/listings', label: 'Parts, repairers and kit' },
  { to: '/connect/jq-lunch-meet', label: 'Event RSVP, no chat' },
  { to: '/profile', label: 'Profile, saved items, privacy' },
]

export function Shell() {
  const store = useStore()
  const location = useLocation()
  const navigate = useNavigate()
  const hideNav = ['/', '/location'].includes(location.pathname)
  const time = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bodyRef.current?.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className={`stage ${store.presenterMode ? '' : 'client'}`}>
      {store.presenterMode ? (
        <aside className="panel">
          <div className="kicker">Internal presenter view</div>
          <h1>City Riders</h1>
          <p>Clickable mockup for the February prototype gate. Use this panel to jump through the rider journey without hunting for screens.</p>
          <h2>Demo path</h2>
          <ol>
            {demoSteps.map((step) => (
              <li key={step.to}>
                <button className="ghost" style={{ minHeight: 36, padding: '0 10px' }} onClick={() => navigate(step.to)}>
                  {step.label}
                </button>
              </li>
            ))}
          </ol>
          <div className="panel-actions" style={{ marginTop: 18 }}>
            <button className="solid" onClick={() => store.setPresenterMode(false)}>Switch to client view</button>
            <button className="ghost" onClick={() => store.resetDemo()}>Reset demo data</button>
          </div>
        </aside>
      ) : null}

      <div className="phone-wrap">
        <div className="desktop-only" style={{ color: '#f4f1ea', fontSize: 13 }}>
          Mobile-first mockup · Birmingham pilot story
          {!store.presenterMode ? (
            <>
              {' · '}
              <button className="ghost" style={{ minHeight: 32 }} onClick={() => store.setPresenterMode(true)}>
                Presenter view
              </button>
            </>
          ) : null}
        </div>
        <div className="phone">
          <div className="status-bar">
            <span className="mono">{time}</span>
            <span>Prototype</span>
          </div>
          <div ref={bodyRef} className={`app-body ${hideNav ? 'no-nav' : ''}`}>
            <Outlet />
          </div>
          {hideNav ? null : (
            <nav className="bottom-nav" aria-label="Primary">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <NavLink key={tab.to} to={tab.to} className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}>
                    <Icon />
                    {tab.label}
                  </NavLink>
                )
              })}
            </nav>
          )}
          {store.toast ? <div className="toast">{store.toast.message}</div> : null}
        </div>
      </div>

      {store.presenterMode ? (
        <aside className="panel">
          <div className="kicker">What to emphasise</div>
          <h2>Unique proposition</h2>
          <p>Verified local parking, one connected journey, and real-world community. This is a Birmingham utility product, not another touring navigator or chat network.</p>
          <h2>Say this</h2>
          <ul>
            <li>Parking shows source, charges, restrictions and last checked date.</li>
            <li>No live occupancy claims.</li>
            <li>Directions open an established maps app.</li>
            <li>Riders meet in person. There is no private messaging.</li>
            <li>Parts, repairers and merchandise are reached through labelled adverts.</li>
            <li>The listings home shows vendor, repairer and kit details, with no checkout or booking.</li>
          </ul>
          <h2>Do not promise</h2>
          <ul>
            <li>Safest routes or live bay availability</li>
            <li>National coverage at launch</li>
            <li>In-app checkout, racing tools or heated gloves</li>
          </ul>
        </aside>
      ) : null}
    </div>
  )
}
