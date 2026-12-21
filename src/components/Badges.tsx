import type { Provenance } from '../types'

const labels: Record<Provenance, string> = {
  council: 'Council-sourced',
  partner: 'Partner-verified',
  community: 'Community-submitted',
}

export function ProvenanceBadge({ value }: { value: Provenance }) {
  return <span className={`badge ${value}`}>{labels[value]}</span>
}

export function ChargeBadge({ charge, label }: { charge: 'free' | 'paid'; label: string }) {
  const short = charge === 'free' ? 'Free' : label.includes('£') ? label.replace(' listed charge', '') : 'Paid'
  return <span className={`badge ${charge}`}>{short}</span>
}
