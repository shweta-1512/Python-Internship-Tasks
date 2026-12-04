import { useState } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Contact from './pages/Contact.jsx'
import Destinations from './pages/Destinations.jsx'
import DestinationDetails from './pages/DestinationDetails.jsx'
import Packages from './pages/Packages.jsx'
import PackageDetails from './pages/PackageDetails.jsx'
import Favorites from './pages/Favorites.jsx'
import About from './pages/About.jsx'
import SignIn from './pages/SignIn.jsx'
import Register from './pages/Register.jsx'
import AdminLogin from './pages/AdminLogin.jsx'
import AdminLayout from './components/AdminLayout.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import AdminResourcePage from './pages/AdminResourcePage.jsx'
import AdminSettings from './pages/AdminSettings.jsx'
import adminSeed from './data/adminSeed.json'
import destinationSeed from './data/destinations.json'
import packageSeed from './data/packages.json'
import './styles/app.css'
import './styles/theme.css'
import './styles/admin.css'

function NotFound() {
  return <main className="placeholder"><h1>Page not found</h1><p>We couldn’t find that page.</p><Link className="primary-btn" to="/">Return home</Link></main>
}

function readStoredJson(key, fallback) {
  try {
    const stored = JSON.parse(localStorage.getItem(key))
    return stored ?? fallback
  } catch { return fallback }
}

export default function App() {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')
  const [favorites, setFavorites] = useState(() => readStoredJson('travel-favorites', []))
  const [favoriteDestinationIds, setFavoriteDestinationIds] = useState(() => {
    const saved = readStoredJson('travel-destination-favorites', [])
    return Array.isArray(saved) ? saved : []
  })
  const [adminSession, setAdminSession] = useState(() => readStoredJson('travel-admin-session', null))
  const [adminData, setAdminData] = useState(() => {
    const saved = readStoredJson('travel-admin-data', {})
    return {
      ...adminSeed,
      ...saved,
      destinations: Array.isArray(saved.destinations) ? saved.destinations : destinationSeed,
      packages: Array.isArray(saved.packages) ? saved.packages : packageSeed,
      destinationStatus: saved.destinationStatus || {},
      packageStatus: saved.packageStatus || {},
      offerStatus: saved.offerStatus || {},
    }
  })

  function toggleFavorite(pkg) {
    setFavorites((current) => {
      const updated = current.some((item) => item.id === pkg.id) ? current.filter((item) => item.id !== pkg.id) : [...current, pkg]
      localStorage.setItem('travel-favorites', JSON.stringify(updated))
      return updated
    })
  }

  function toggleDestinationFavorite(destinationId) {
    setFavoriteDestinationIds((current) => {
      const updated = current.includes(destinationId) ? current.filter((id) => id !== destinationId) : [...current, destinationId]
      localStorage.setItem('travel-destination-favorites', JSON.stringify(updated))
      return updated
    })
  }

  function loginAdmin(session) {
    localStorage.setItem('travel-admin-session', JSON.stringify(session))
    setAdminSession(session)
  }

  function logoutAdmin() {
    localStorage.removeItem('travel-admin-session')
    setAdminSession(null)
  }

  function updateAdminData(updater) {
    setAdminData((current) => {
      const updated = typeof updater === 'function' ? updater(current) : updater
      localStorage.setItem('travel-admin-data', JSON.stringify(updated))
      return updated
    })
  }

  return (
    <div className={`app-shell${isAdminRoute ? ' admin-app-shell' : ''}`}>
      {!isAdminRoute && <Header />}
      <Routes>
        <Route path="/" element={<Home favoriteDestinationIds={favoriteDestinationIds} toggleDestinationFavorite={toggleDestinationFavorite} favorites={favorites} toggleFavorite={toggleFavorite} />} />
        <Route path="/destinations" element={<Destinations favoriteDestinationIds={favoriteDestinationIds} toggleDestinationFavorite={toggleDestinationFavorite} />} />
        <Route path="/destinations/:slug" element={<DestinationDetails />} />
        <Route path="/packages" element={<Packages favorites={favorites} toggleFavorite={toggleFavorite} />} />
        <Route path="/packages/:packageId" element={<PackageDetails />} />
        <Route path="/favorites" element={<Favorites favorites={favorites} toggleFavorite={toggleFavorite} favoriteDestinationIds={favoriteDestinationIds} toggleDestinationFavorite={toggleDestinationFavorite} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signin" element={<SignIn onLogin={loginAdmin} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/login" element={<AdminLogin admin={adminSession} onLogin={loginAdmin} />} />
        <Route path="/admin" element={<AdminLayout admin={adminSession} onLogout={logoutAdmin} adminData={adminData} updateAdminData={updateAdminData} />}>
          <Route index element={<AdminDashboard />} />
          <Route path="destinations" element={<AdminResourcePage resource="destinations" />} />
          <Route path="packages" element={<AdminResourcePage resource="packages" />} />
          <Route path="categories" element={<AdminResourcePage resource="categories" />} />
          <Route path="users" element={<AdminResourcePage resource="users" />} />
          <Route path="offers" element={<AdminResourcePage resource="offers" />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="*" element={<AdminDashboard />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      {!isAdminRoute && <Footer />}
    </div>
  )
}
