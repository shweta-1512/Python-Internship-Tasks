import { Link } from 'react-router-dom'
import PackageCard from '../components/PackageCard.jsx'
import DestinationList from '../components/DestinationList.jsx'
import destinations from '../data/destinations.json'

export default function Favorites({ favorites, toggleFavorite, favoriteDestinationIds = [], toggleDestinationFavorite = () => {} }) {
  const savedDestinations = destinations.filter((place) => favoriteDestinationIds.includes(place.slug))
  const hasFavorites = favorites.length > 0 || savedDestinations.length > 0
  return (
    <main className="favorites-page">
      <section className="packages-hero"><p className="eyebrow dark">YOUR PERSONAL COLLECTION</p><h1>Your favorite <em>journeys.</em></h1><p>All your saved travel experiences in one place.</p></section>
      {!hasFavorites ? <div className="empty-favorites"><div className="empty-heart">♡</div><h2>No favorites yet</h2><p>Save destinations or travel packages by clicking the heart icon.</p><Link to="/destinations" className="primary-btn">Explore destinations ↗</Link></div> : <>
        {savedDestinations.length > 0 && <section className="favorites-section"><div className="section-heading"><div><p className="eyebrow dark">PLACES YOU LOVE</p><h2>Favorite <em>destinations.</em></h2></div></div><DestinationList destinations={savedDestinations} favoriteIds={favoriteDestinationIds} toggleFavorite={toggleDestinationFavorite} /></section>}
        {favorites.length > 0 && <section className="favorites-section"><div className="section-heading"><div><p className="eyebrow dark">YOUR SAVED JOURNEYS</p><h2>Favorite <em>packages.</em></h2></div></div><div className="package-grid">{favorites.map((pkg) => <PackageCard key={pkg.id} pkg={pkg} saved onToggleFavorite={toggleFavorite} />)}</div></section>}
      </>}
    </main>
  )
}
