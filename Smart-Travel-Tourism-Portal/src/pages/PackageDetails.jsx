import { Link, useParams } from 'react-router-dom'
import packages from '../data/packages.json'
import AutoImageGallery from '../components/AutoImageGallery.jsx'

export default function PackageDetails() {
  const { packageId } = useParams()
  const pkg = packages.find((item) => String(item.id) === packageId)

  if (!pkg) {
    return <main className="placeholder"><h1>Package not found</h1><p>We couldn’t find a tour package with that ID.</p><Link to="/packages" className="primary-btn">Browse packages</Link></main>
  }

  return (
    <main className="package-details-page">
      <Link to="/packages" className="package-details-back">← All packages</Link>
      <section className="package-details-hero">
        <AutoImageGallery images={pkg.images} alt={pkg.name} />
        <div className="package-details-copy">
          <p className="eyebrow dark">{pkg.category} · {pkg.location}</p>
          <h1>{pkg.name}</h1>
          <p>{pkg.description}</p>
          <p className="package-duration">◷ {pkg.duration}</p>
          <p className="package-details-price">₹{pkg.price.toLocaleString('en-IN')} <small>/ person</small></p>
          <Link to="/contact" className="primary-btn">Plan this trip ↗</Link>
        </div>
      </section>
      <section className="package-details-highlights">
        <p className="eyebrow dark">THE EXPERIENCE</p><h2>Trip highlights</h2>
        {pkg.highlights?.length ? <ul>{pkg.highlights.map((highlight) => <li key={highlight}><span>✦</span>{highlight}</li>)}</ul> : <p>Contact us to learn more about this itinerary.</p>}
      </section>
    </main>
  )
}
