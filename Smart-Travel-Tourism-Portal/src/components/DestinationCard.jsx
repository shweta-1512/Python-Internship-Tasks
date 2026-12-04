import { Link } from 'react-router-dom'

export default function DestinationCard({ place, index = 0, favoriteIds = [], toggleFavorite = () => {} }) {
  const isFavorite = favoriteIds.includes(place.slug)
  return (
    <article className={`destination-card card-${index % 3}`}>
      <img src={place.image} alt={`${place.name}, ${place.country}`} loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80" }} />
      <button className={`destination-favorite-btn${isFavorite ? ' saved' : ''}`} type="button" aria-label={`${isFavorite ? 'Remove' : 'Add'} ${place.name} ${isFavorite ? 'from' : 'to'} favorites`} aria-pressed={isFavorite} title={isFavorite ? 'Remove from favorites' : 'Add to favorites'} onClick={() => toggleFavorite(place.slug)}>{isFavorite ? '♥' : '♡'}</button>
      <div className="card-overlay">
        <span>{place.location || place.country}</span>
        <h3>{place.name}</h3>
        <p>{place.description}</p>
        {place.estimatedPrice != null && (
          <p className="destination-price">From ₹{place.estimatedPrice.toLocaleString('en-IN')} / person</p>
        )}
        <Link to={`/destinations/${place.slug}`} className="destination-plan-btn">View details ↗</Link>
      </div>
      <span className="card-number">{String(index + 1).padStart(2, '0')}</span>
    </article>
  )
}

