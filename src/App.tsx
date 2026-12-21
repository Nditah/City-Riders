import { Navigate, Route, Routes } from 'react-router-dom'
import { Shell } from './components/Shell'
import { Saved, Profile, Report, SubmitEvent } from './screens/Account'
import { Connect, EventDetail } from './screens/Connect'
import { Discover, PlaceDetail } from './screens/Discover'
import { ListingDetail, Listings } from './screens/Listings'
import { Home } from './screens/Home'
import { Park, ParkingDetail } from './screens/Park'
import { Ride } from './screens/Ride'
import { LocationGate, Welcome } from './screens/Welcome'

export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route path="/" element={<Welcome />} />
        <Route path="/location" element={<LocationGate />} />
        <Route path="/home" element={<Home />} />
        <Route path="/park" element={<Park />} />
        <Route path="/park/:id" element={<ParkingDetail />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/discover/:id" element={<PlaceDetail />} />
        <Route path="/listings" element={<Listings />} />
        <Route path="/listings/:id" element={<ListingDetail />} />
        <Route path="/connect" element={<Connect />} />
        <Route path="/connect/:id" element={<EventDetail />} />
        <Route path="/ride" element={<Ride />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/submit-event" element={<SubmitEvent />} />
        <Route path="/report/:kind/:id" element={<Report />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
