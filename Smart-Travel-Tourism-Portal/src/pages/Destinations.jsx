import { useState } from 'react'
import destinations from '../data/destinations.json'
import DestinationList from '../components/DestinationList.jsx'

export default function Destinations({ favoriteDestinationIds, toggleDestinationFavorite }) {
  const [search, setSearch] = useState('')
  const [region, setRegion] = useState(() => new URLSearchParams(window.location.search).get('region') || 'all')
  const [budget, setBudget] = useState('all')
  const regions = [...new Set(destinations.map((place) => place.region))].filter(Boolean)

  const filteredDestinations = destinations.filter((place) => {
    const query = search.trim().toLowerCase()
    const matchesSearch = [place.name, place.country, place.location, place.region]
      .some((value) => value.toLowerCase().includes(query))
    const matchesRegion = region === 'all' || place.region === region
    const price = place.estimatedPrice
    const matchesBudget = budget === 'all' ||
      (budget === 'low' ? price < 25000 : budget === 'medium' ? price >= 25000 && price <= 75000 : price > 75000)
    return matchesSearch && matchesRegion && matchesBudget
  })

  const clearFilters = () => { setSearch(''); setRegion('all'); setBudget('all') }

  return (
    <main className="destinations-page">
      <section className="destinations-hero">
        <p className="eyebrow dark">EXPLORE THE WORLD</p>
        <h1>Discover your <em>next escape.</em></h1>
        <p>Explore beautiful destinations, unforgettable landscapes and places worth discovering.</p>
      </section>
      <section className="explore-section">
        <div className="destination-filters">
          <input aria-label="Search destinations" type="search" placeholder="Search destination or country..." value={search} onChange={(event) => setSearch(event.target.value)} />
          <select aria-label="Filter by region" value={region} onChange={(event) => setRegion(event.target.value)}>
            <option value="all">All regions</option>
            {regions.map((item) => <option value={item} key={item}>{item}</option>)}
          </select>
          <select aria-label="Filter by estimated budget" value={budget} onChange={(event) => setBudget(event.target.value)}>
            <option value="all">All budgets</option><option value="low">Under ₹25,000</option>
            <option value="medium">₹25,000–₹75,000</option><option value="high">Above ₹75,000</option>
          </select>
          <button className="clear-filters-btn" type="button" onClick={clearFilters}>Clear filters</button>
        </div>
        <p className="results-count" aria-live="polite">Showing {filteredDestinations.length} of {destinations.length} destinations</p>
        {filteredDestinations.length ? <DestinationList destinations={filteredDestinations} favoriteIds={favoriteDestinationIds} toggleFavorite={toggleDestinationFavorite} /> : (
          <div className="no-destinations"><h2>No destinations found</h2><p>Try changing your search or filters.</p><button className="clear-filters-btn" type="button" onClick={clearFilters}>Show all destinations</button></div>
        )}
      </section>
    </main>
  )
}
