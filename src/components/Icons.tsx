type IconProps = { title?: string }

export function IconHome({ title }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden={!title}>
      {title ? <title>{title}</title> : null}
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" />
    </svg>
  )
}

export function IconPark({ title }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden={!title}>
      {title ? <title>{title}</title> : null}
      <rect x="5" y="3" width="14" height="18" rx="1" />
      <path d="M9 16V8h4.2a2.6 2.6 0 0 1 0 5.2H9" />
    </svg>
  )
}

export function IconRide({ title }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden={!title}>
      {title ? <title>{title}</title> : null}
      <circle cx="6.5" cy="16.5" r="2.5" />
      <circle cx="17.5" cy="16.5" r="2.5" />
      <path d="M9 16.5h5.2l2.3-5.2H12L9.8 8H7" />
      <path d="M14.5 11.3 16 8h3" />
    </svg>
  )
}

export function IconDiscover({ title }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden={!title}>
      {title ? <title>{title}</title> : null}
      <circle cx="12" cy="12" r="8" />
      <path d="m14.8 9.2-1.5 4.1-4.1 1.5 1.5-4.1 4.1-1.5Z" />
    </svg>
  )
}

export function IconConnect({ title }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden={!title}>
      {title ? <title>{title}</title> : null}
      <circle cx="8" cy="9" r="2.4" />
      <circle cx="16" cy="9" r="2.4" />
      <path d="M4.5 18c.6-2.4 2.2-3.6 3.5-3.6S11 15.6 11.5 18" />
      <path d="M12.5 18c.6-2.4 2.2-3.6 3.5-3.6s2.9 1.2 3.5 3.6" />
    </svg>
  )
}

export function IconBack() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M15 5 8 12l7 7" />
    </svg>
  )
}

export function IconHeart({ filled }: { filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8">
      <path d="M12 20s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.8C19 15.6 12 20 12 20Z" />
    </svg>
  )
}

export function IconUser() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5 19c1.2-3.2 3.4-4.8 7-4.8s5.8 1.6 7 4.8" />
    </svg>
  )
}
