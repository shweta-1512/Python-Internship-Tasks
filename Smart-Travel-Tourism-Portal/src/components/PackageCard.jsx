import { Link } from 'react-router-dom'
import AutoImageGallery from './AutoImageGallery.jsx'
import packages from '../data/packages.json'

export default function PackageCard({ pkg, saved, onToggleFavorite }) {
  // Resolve the current local gallery so older localStorage favorites also get all slides.
  const currentPackage = packages.find((item) => item.id === pkg.id)
  const galleryImages = currentPackage?.images?.length > 1
    ? currentPackage.images
    : pkg.images?.length > 1 ? pkg.images : [pkg.image]

  return (
    <article className="package-card">
      <div className="package-image">
        <AutoImageGallery images={galleryImages} alt={pkg.name} />
        <button className={`favorite-btn ${saved ? 'saved' : ''}`} type="button" onClick={() => onToggleFavorite(pkg)} aria-label={saved ? `Remove ${pkg.name} from favorites` : `Save ${pkg.name} to favorites`} aria-pressed={saved}>{saved ? '♥' : '♡'}</button>
        <span className="package-category">{pkg.category}</span>
      </div>
      <div className="package-content">
        <p className="package-location">{pkg.location}</p><h3>{pkg.name}</h3>
        <p className="package-description">{pkg.description}</p>
        {pkg.highlights?.length > 0 && <ul className="package-highlights">{pkg.highlights.slice(0, 2).map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}
        <div className="package-duration"><span>◷ {pkg.duration}</span></div>
        <div className="package-bottom">
          <div className="package-price"><small>Starting from</small><strong>₹{pkg.price.toLocaleString('en-IN')}</strong><small>/ person</small></div>
          <div className="package-card-actions"><Link to={`/packages/${pkg.id}`} className="package-details-link">View details</Link><Link to="/contact" className="book-btn">Plan this trip ↗</Link></div>
        </div>
      </div>
    </article>
  )
}

