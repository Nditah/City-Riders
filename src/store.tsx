import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { seedEvents } from './data'
import type { ReportKind, RiderEvent, RiderProfile } from './types'

type Toast = { id: number; message: string }

type AppState = {
  onboarded: boolean
  locationChoice: 'unset' | 'allowed' | 'declined'
  profile: RiderProfile | null
  favouriteParking: string[]
  favouritePlaces: string[]
  rsvps: string[]
  submittedEvents: RiderEvent[]
  reports: { kind: ReportKind; id: string; note: string }[]
  presenterMode: boolean
  toast: Toast | null
}

type Store = AppState & {
  events: RiderEvent[]
  completeOnboarding: () => void
  setLocationChoice: (choice: 'allowed' | 'declined') => void
  signIn: (profile: RiderProfile) => void
  signOut: () => void
  toggleParkingFavourite: (id: string) => void
  togglePlaceFavourite: (id: string) => void
  toggleRsvp: (id: string) => void
  submitEvent: (event: RiderEvent) => void
  submitReport: (kind: ReportKind, id: string, note: string) => void
  setPresenterMode: (value: boolean) => void
  showToast: (message: string) => void
  resetDemo: () => void
}

const STORAGE_KEY = 'city-riders-mockup'

const defaultState: AppState = {
  onboarded: false,
  locationChoice: 'unset',
  profile: null,
  favouriteParking: [],
  favouritePlaces: [],
  rsvps: [],
  submittedEvents: [],
  reports: [],
  presenterMode: true,
  toast: null,
}

const StoreContext = createContext<Store | null>(null)

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState
    const parsed = JSON.parse(raw) as Partial<AppState>
    return { ...defaultState, ...parsed, toast: null }
  } catch {
    return defaultState
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(loadState)

  useEffect(() => {
    const { toast: _toast, ...persist } = state
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persist))
  }, [state])

  const store = useMemo<Store>(() => {
    const showToast = (message: string) => {
      const id = Date.now()
      setState((current) => ({ ...current, toast: { id, message } }))
      window.setTimeout(() => {
        setState((current) => (current.toast?.id === id ? { ...current, toast: null } : current))
      }, 2400)
    }

    return {
      ...state,
      events: [...seedEvents, ...state.submittedEvents],
      completeOnboarding: () => setState((current) => ({ ...current, onboarded: true })),
      setLocationChoice: (choice) => setState((current) => ({ ...current, locationChoice: choice })),
      signIn: (profile) => {
        setState((current) => ({ ...current, profile }))
        showToast(`Signed in as ${profile.name}`)
      },
      signOut: () => {
        setState((current) => ({ ...current, profile: null }))
        showToast('Continuing as guest')
      },
      toggleParkingFavourite: (id) => {
        setState((current) => {
          const saved = current.favouriteParking.includes(id)
          return {
            ...current,
            favouriteParking: saved
              ? current.favouriteParking.filter((item) => item !== id)
              : [...current.favouriteParking, id],
          }
        })
        showToast(state.favouriteParking.includes(id) ? 'Removed from saved' : 'Parking saved')
      },
      togglePlaceFavourite: (id) => {
        setState((current) => {
          const saved = current.favouritePlaces.includes(id)
          return {
            ...current,
            favouritePlaces: saved
              ? current.favouritePlaces.filter((item) => item !== id)
              : [...current.favouritePlaces, id],
          }
        })
        showToast(state.favouritePlaces.includes(id) ? 'Removed from saved' : 'Place saved')
      },
      toggleRsvp: (id) => {
        setState((current) => {
          const going = current.rsvps.includes(id)
          return {
            ...current,
            rsvps: going ? current.rsvps.filter((item) => item !== id) : [...current.rsvps, id],
          }
        })
        showToast(state.rsvps.includes(id) ? 'RSVP cancelled' : 'You are on the list')
      },
      submitEvent: (event) => {
        setState((current) => ({
          ...current,
          submittedEvents: [event, ...current.submittedEvents],
        }))
        showToast('Event submitted for moderation')
      },
      submitReport: (kind, id, note) => {
        setState((current) => ({
          ...current,
          reports: [...current.reports, { kind, id, note }],
        }))
        showToast('Thanks — correction sent for review')
      },
      setPresenterMode: (value) => setState((current) => ({ ...current, presenterMode: value })),
      showToast,
      resetDemo: () => {
        setState({ ...defaultState, presenterMode: state.presenterMode })
        showToast('Demo reset')
      },
    }
  }, [state])

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
}

export function useStore() {
  const store = useContext(StoreContext)
  if (!store) throw new Error('useStore must be used within StoreProvider')
  return store
}
