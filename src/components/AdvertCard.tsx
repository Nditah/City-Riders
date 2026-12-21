import { Link } from 'react-router-dom'

type Advert = {
  id: string
  sponsor: string
  headline: string
  body: string
  cta: string
  to: string
}

export const adverts: Record<string, Advert> = {
  homeParts: {
    id: 'home-parts',
    sponsor: 'Redline Motor Cycles',
    headline: 'Need parts before the next ride?',
    body: 'Browse local spare-part vendors and rider kit. Directory listings only.',
    cta: 'Open parts and kit',
    to: '/listings',
  },
  parkKit: {
    id: 'park-kit',
    sponsor: 'Chas Mann Motorcycles',
    headline: 'Parked up? Check local kit and parts.',
    body: 'Sponsored listing for Birmingham vendors. City Riders does not sell the goods.',
    cta: 'See vendor adverts',
    to: '/listings',
  },
  rideParts: {
    id: 'ride-parts',
    sponsor: 'Vale-Onslow Motorcycles',
    headline: 'Tyres, servicing and spare parts nearby',
    body: 'Paid placement taking riders to local repairers and parts vendors.',
    cta: 'View repairers',
    to: '/listings?category=repairers',
  },
  discoverMerch: {
    id: 'discover-merch',
    sponsor: 'Sabre',
    headline: 'Sabre motorcycle gloves',
    body: 'Paid placement for Sabre gloves in the City Riders directory. Contact the seller to buy.',
    cta: 'View Sabre gloves',
    to: '/listings/sabre-gloves',
  },
  connectKit: {
    id: 'connect-kit',
    sponsor: 'City Riders partners',
    headline: 'Kit up for the next meet',
    body: 'Advert for local parts, repairers and kit. No in-app checkout or booking.',
    cta: 'Open listings home',
    to: '/listings',
  },
}

export function AdvertCard({ advert }: { advert: Advert }) {
  return (
    <Link to={advert.to} className="advert-card">
      <div className="advert-meta">
        <span className="badge advert">Advert</span>
        <span className="small muted">{advert.sponsor}</span>
      </div>
      <h3>{advert.headline}</h3>
      <p className="small">{advert.body}</p>
      <span className="advert-cta">{advert.cta}</span>
    </Link>
  )
}
