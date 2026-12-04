import { Link, useParams } from 'react-router-dom'
import destinations from '../data/destinations.json'
import AutoImageGallery from '../components/AutoImageGallery.jsx'

export default function DestinationDetails() {
  const { slug } = useParams()
  const place = destinations.find((item) => item.slug === slug)

  if (!place) {
    return (
      <main className="placeholder">
        <h1>Destination not found</h1>
        <p>We couldn’t find a destination with that ID in our travel guide.</p>
        <Link to="/destinations" className="primary-btn">Browse destinations</Link>
      </main>
    )
  }

  return (
    <main className="destination-details">
      <AutoImageGallery className="destination-details-image" images={place.images} alt={`${place.name}, ${place.country}`} />
      <section className="destination-details-content">
        <p className="eyebrow dark">{place.location}</p>
        <h1>{place.name}</h1>
        <p>{place.longDescription || place.description}</p>
        <p className="destination-details-price">Estimated from ₹{place.estimatedPrice.toLocaleString('en-IN')} per person</p>
        <div className="hero-actions">
          <Link to="/contact" className="primary-btn">Plan a trip ↗</Link>
          <Link to="/destinations" className="text-btn">Back to destinations</Link>
        </div>
      </section>
      <section className="destination-guide" aria-label={`${place.name} travel guide`}>
        <article><span className="guide-icon">✦</span><h2>Top attractions</h2><ul>{place.attractions.map((attraction) => <li key={attraction}>{attraction}</li>)}</ul></article>
        <article><span className="guide-icon">☼</span><h2>Best time to visit</h2><p>{place.bestTime}</p></article>
        <article><span className="guide-icon">↗</span><h2>Travel information</h2><p>{place.travelInfo}</p></article>
        <article><span className="guide-icon">₹</span><h2>Estimated budget</h2><p>{place.budget}</p></article>
      </section>
    </main>
  )
}
