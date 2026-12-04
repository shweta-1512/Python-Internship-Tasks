import DestinationCard from './DestinationCard.jsx'

export default function DestinationList({ destinations, favoriteIds = [], toggleFavorite }) {
  if (!destinations.length) return null
  return (
    <div className="destination-grid">
      {destinations.map((place, index) => (
        <DestinationCard key={place.slug || place.name} place={place} index={index} favoriteIds={favoriteIds} toggleFavorite={toggleFavorite} />
      ))}
    </div>
  )
}
