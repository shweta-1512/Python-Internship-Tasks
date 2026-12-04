import { Link } from 'react-router-dom'
import Brand from './Brand.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand"><Brand footer /><p>Find your somewhere.</p></div>
      <nav className="footer-navigation" aria-label="Smart Travel navigation">
        <h2>Smart Travel</h2>
        <Link to="/">Home</Link>
        <Link to="/destinations">Destinations</Link>
        <Link to="/packages">Packages</Link>
        <Link to="/favorites">Favorites</Link>
      </nav>
      <div className="footer-contact">
        <h2>Get in touch</h2>
        <Link className="footer-contact-link" to="/contact">Contact us <span>↗</span></Link>
        <a className="footer-contact-link" href="mailto:hello@safarsathi.com">hello@safarsathi.com</a>
        <address>⌖ &nbsp;Pune, Maharashtra, India</address>
      </div>
      <p className="footer-note">Smart Travel &amp; Tourism Portal</p>
    </footer>
  )
}
