import { NavLink, Link } from 'react-router-dom'
import Brand from './Brand.jsx'

const links = [
  ['Home', '/'], ['Destinations', '/destinations'], ['Packages', '/packages'],
  ['Favorites', '/favorites'], ['About', '/about'], ['Contact', '/contact'],
]

export default function Header() {
  return (
    <header className="site-header">
      <Brand />
      <nav aria-label="Main navigation">
        {links.map(([label, path]) => (
          <NavLink key={path} to={path} end={path === '/'} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{label}</NavLink>
        ))}
      </nav>
      <div className="header-actions">
        <Link className="header-signin" to="/signin">Login</Link>
      </div>
    </header>
  )
}

