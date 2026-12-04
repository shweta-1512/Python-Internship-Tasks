import { useState } from 'react'
import Brand from './Brand.jsx'
import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'

const navigation = [
  { label: 'Dashboard', path: '/admin', icon: '▦', end: true },
  { label: 'Manage Destinations', path: '/admin/destinations', icon: '⌖' },
  { label: 'Manage Packages', path: '/admin/packages', icon: '▣' },
  { label: 'Manage Categories', path: '/admin/categories', icon: '◈' },
  { label: 'Manage Users', path: '/admin/users', icon: '♙' },
  { label: 'Offers & Promotions', path: '/admin/offers', icon: '✳' },
  { label: 'Settings', path: '/admin/settings', icon: '⚙' },
]

export default function AdminLayout({ admin, onLogout, adminData, updateAdminData }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const activeOffers = adminData.offers.filter((offer) => offer.status === 'Active' && offer.validUntil >= new Date().toISOString().slice(0, 10)).length

  if (!admin) return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />

  function handleLogout() {
    onLogout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="admin-shell">
      <button className={`admin-sidebar-scrim${sidebarOpen ? ' visible' : ''}`} aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />
      <aside className={`admin-sidebar${sidebarOpen ? ' open' : ''}`}>
        <Brand to="/admin" className="admin-brand" />
        <p className="admin-sidebar-label">WORKSPACE</p>
        <nav className="admin-sidebar-nav" aria-label="Admin navigation">
          {navigation.map((item) => <NavLink key={item.path} end={item.end} to={item.path} onClick={() => setSidebarOpen(false)} className={({ isActive }) => `admin-nav-link${isActive ? ' active' : ''}`}><span className="admin-nav-icon">{item.icon}</span>{item.label}</NavLink>)}
        </nav>
        <div className="admin-sidebar-bottom">
          <Link to="/" className="admin-back-site">↗ <span>View travel portal</span></Link>
          <button className="admin-nav-link admin-logout" onClick={handleLogout}><span className="admin-nav-icon">⇥</span>Logout</button>
        </div>
      </aside>
      <div className="admin-main-column">
        <header className="admin-topbar">
          <button className="admin-menu-toggle" aria-label="Open navigation" onClick={() => setSidebarOpen(true)}>☰</button>
          <div className="admin-topbar-title"><span className="admin-topbar-kicker">SafarSathi / Admin</span><h1>Admin Panel</h1></div>
          <label className="admin-search"><span>⌕</span><input aria-label="Search dashboard data" placeholder="Search anything..." value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} /><kbd>⌘ K</kbd></label>
          <div className="admin-notification-wrap">
            <button className={`admin-notification${notificationsOpen ? ' active' : ''}`} aria-label="Notifications" aria-expanded={notificationsOpen} onClick={() => setNotificationsOpen((open) => !open)}>♧{activeOffers > 0 && <i />}</button>
            {notificationsOpen && <div className="admin-notification-popover"><strong>Updates</strong><p>{activeOffers} active offer{activeOffers === 1 ? '' : 's'} are running.</p><p>{adminData.activities[0]?.message || 'No recent activity.'}</p><Link to="/admin/offers" onClick={() => setNotificationsOpen(false)}>Review offers ↗</Link></div>}
          </div>
          <div className="admin-profile"><span className="admin-avatar">PA</span><span><strong>{admin.name}</strong><small>Administrator</small></span><button aria-label="Log out" title="Log out" onClick={handleLogout}>⌄</button></div>
        </header>
        <main className="admin-content">
          <Outlet context={{ admin, adminData, updateAdminData, searchTerm }} />
        </main>
        <footer className="admin-footer"><span>SafarSathi Admin</span><span>Frontend demo · Local data only</span></footer>
      </div>
    </div>
  )
}

