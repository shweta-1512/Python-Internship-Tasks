import { Link } from 'react-router-dom'
import logoMark from '../assets/safarsathi-mark.svg'

export default function Brand({ footer = false, className = '', to = '/' }) {
  const classes = ['brand', footer ? 'footer-brand' : '', className].filter(Boolean).join(' ')
  return (
    <Link to={to} className={classes} aria-label="SafarSathi home">
      <img className="brand-logo" src={logoMark} alt="" aria-hidden="true" />
      <span className="brand-name"><span>Safar</span><span className="brand-accent">Sathi</span></span>
    </Link>
  )
}
