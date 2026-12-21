export type Provenance = 'council' | 'partner' | 'community'

export type ParkingCharge = 'free' | 'paid'

export type ParkingBay = {
  id: string
  name: string
  street: string
  postcode: string
  area: string
  spaces: number
  charge: ParkingCharge
  chargeLabel: string
  restriction: string
  hours: string
  notes?: string
  source: string
  sourceUrl: string
  provenance: Provenance
  verifiedOn: string
  lat: number
  lng: number
  nearby: string[]
}

export type PlaceCategory = 'cafe' | 'venue' | 'service' | 'scenic' | 'museum'

export type ListingCategory = 'parts' | 'merchandise' | 'repairers' | 'both'

export type Listing = {
  id: string
  name: string
  category: ListingCategory
  area: string
  address: string
  postcode: string
  summary: string
  listedGoods: string[]
  image: string
  imageAlt: string
  hours: string
  parkingHint: string
  contactLabel: string
  contactUrl: string
  source: string
  provenance: Provenance
  verifiedOn: string
  lat: number
  lng: number
}

export type Place = {
  id: string
  name: string
  category: PlaceCategory
  area: string
  address: string
  postcode: string
  summary: string
  riderRelevance: string
  hours: string
  parkingHint: string
  source: string
  provenance: Provenance
  verifiedOn: string
  lat: number
  lng: number
}

export type EventKind = 'ride' | 'meet' | 'club'

export type RiderEvent = {
  id: string
  title: string
  kind: EventKind
  date: string
  startTime: string
  endTime: string
  meetingPoint: string
  area: string
  organiser: string
  description: string
  announcement?: string
  externalUrl?: string
  visibility: 'public'
  status: 'scheduled' | 'cancelled'
  attending: number
  provenance: Provenance
  verifiedOn: string
  parkingIds: string[]
  placeId?: string
}

export type RiderProfile = {
  name: string
  bike: string
  ridingStyle: 'commute' | 'leisure' | 'both'
}

export type ReportKind = 'parking' | 'place' | 'event' | 'listing'
