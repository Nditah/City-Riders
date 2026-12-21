import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ProvenanceBadge } from '../components/Badges'
import { Header } from '../components/Header'
import { assetUrl, listings, mapsUrl } from '../data'
import type { ListingCategory } from '../types'

const categories: { id: 'all' | ListingCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'parts', label: 'Parts' },
  { id: 'repairers', label: 'Repairers' },
  { id: 'merchandise', label: 'Merchandise' },
  { id: 'both', label: 'Parts and kit' },
]

function categoryLabel(category: ListingCategory) {
  if (category === 'parts') return 'Spare parts'
  if (category === 'merchandise') return 'Merchandise'
  if (category === 'repairers') return 'Repairer'
  return 'Parts and merchandise'
}

export function Listings() {
  const [params, setParams] = useSearchParams()
  const requested = params.get('category')
  const category = categories.some((item) => item.id === requested)
    ? (requested as (typeof categories)[number]['id'])
    : 'all'
  const [query, setQuery] = useState('')
  const results = useMemo(
    () =>
      listings.filter((listing) => {
        const matchesCategory =
          category === 'all' ||
          listing.category === category ||
          ((category === 'parts' || category === 'merchandise') && listing.category === 'both')
        const haystack = `${listing.name} ${listing.area} ${listing.summary} ${listing.listedGoods.join(' ')}`.toLowerCase()
        return matchesCategory && haystack.includes(query.toLowerCase())
      }),
    [category, query],
  )

  return (
    <div>
      <Header subtitle="Parts, repairers and kit · directory only" />
      <h1 className="screen-title">Parts, repairers and kit</h1>
      <p className="lede">
        Home for spare-part vendors, motorcycle repairers and merchandise sellers. City Riders shows the listing and business details. Riders contact or visit the vendor to buy or book work.
      </p>
      <input className="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search vendors, repairers or goods" />
      <div className="chip-row" style={{ margin: '10px 0 12px' }}>
        {categories.map((item) => (
          <button
            key={item.id}
            className={`chip ${category === item.id ? 'active' : ''}`}
            onClick={() => setParams(item.id === 'all' ? {} : { category: item.id })}
          >
            {item.label}
          </button>
        ))}
      </div>
      {results.map((listing) => (
        <Link key={listing.id} to={`/listings/${listing.id}`} className="place-card listing-card">
          <img src={assetUrl(listing.image)} alt="" />
          <div>
            <h3>{listing.name}</h3>
            <div className="muted small">{listing.area} · {categoryLabel(listing.category)}</div>
            <p className="small">{listing.summary}</p>
            <ProvenanceBadge value={listing.provenance} />
          </div>
        </Link>
      ))}
      {results.length === 0 ? <div className="empty">No listings match that search.</div> : null}
    </div>
  )
}

export function ListingDetail() {
  const { id } = useParams()
  const listing = listings.find((item) => item.id === id)
  const navigate = useNavigate()
  if (!listing) return <div className="empty">That listing is not in the sample directory.</div>

  return (
    <div>
      <Header back title="Listing" />
      <figure className="listing-photo">
        <img src={assetUrl(listing.image)} alt={listing.imageAlt} />
        <figcaption>Sample image for the prototype. Not a photo of this business.</figcaption>
      </figure>
      <div className="detail-hero">
        <ProvenanceBadge value={listing.provenance} />
        <h1>{listing.name}</h1>
        <div>{listing.address}, <span className="mono">{listing.postcode}</span></div>
      </div>
      <p>{listing.summary}</p>
      <div className="notice">
        {listing.category === 'repairers'
          ? 'Directory listing only. Contact or visit the repairer to book work. There is no in-app booking or payment.'
          : 'Directory listing only. Contact or visit the vendor to buy. There is no in-app checkout.'}
      </div>
      <dl className="kv info-card">
        <dt>Category</dt><dd>{categoryLabel(listing.category)}</dd>
        <dt>{listing.category === 'repairers' ? 'Services' : 'Listed goods'}</dt><dd>{listing.listedGoods.join(', ')}</dd>
        <dt>Hours</dt><dd>{listing.hours}</dd>
        <dt>Parking</dt><dd>{listing.parkingHint}</dd>
        <dt>Source</dt><dd>{listing.source}</dd>
        <dt>Last checked</dt><dd className="mono">{listing.verifiedOn}</dd>
      </dl>
      <div className="stack">
        <a className="solid block" style={{ display: 'grid', placeItems: 'center', textDecoration: 'none' }} href={mapsUrl(listing.lat, listing.lng, listing.name)} target="_blank" rel="noreferrer">
          Open directions
        </a>
        <a className="ghost block" style={{ display: 'grid', placeItems: 'center', textDecoration: 'none' }} href={listing.contactUrl} target="_blank" rel="noreferrer">
          {listing.contactLabel}
        </a>
        <button className="ghost block" onClick={() => navigate('/ride')}>Plan ride and parking</button>
        <button className="ghost block danger" onClick={() => navigate(`/report/listing/${listing.id}`)}>Report a correction</button>
      </div>
    </div>
  )
}
