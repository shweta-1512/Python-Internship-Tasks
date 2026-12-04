import { useState } from 'react'
import packages from '../data/packages.json'
import PackageCard from '../components/PackageCard.jsx'

export default function Packages({ favorites, toggleFavorite }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [priceRange, setPriceRange] = useState('all')
  const [duration, setDuration] = useState('all')
  const [sortPrice, setSortPrice] = useState('default')
  const filteredPackages = packages.filter((pkg) => {
    const query = search.toLowerCase()
    const days = Number.parseInt(pkg.duration, 10)
    const matchesPrice = priceRange === 'all' || (priceRange === 'under-25000' ? pkg.price < 25000 : priceRange === '25000-50000' ? pkg.price >= 25000 && pkg.price <= 50000 : pkg.price > 50000)
    const matchesDuration = duration === 'all' || (duration === 'short' ? days <= 4 : duration === 'medium' ? days >= 5 && days <= 6 : days >= 7)
    return (pkg.name.toLowerCase().includes(query) || pkg.location.toLowerCase().includes(query)) && (category === 'All' || pkg.category === category) && matchesPrice && matchesDuration
  }).sort((a, b) => sortPrice === 'low-high' ? a.price - b.price : sortPrice === 'high-low' ? b.price - a.price : 0)

  return (
    <main className="packages-page">
      <section className="packages-hero"><p className="eyebrow dark">CURATED TRAVEL EXPERIENCES</p><h1>Find your perfect <em>journey.</em></h1><p>Discover handpicked journeys designed to make every moment memorable.</p></section>
      <section className="package-controls">
        <input aria-label="Search packages" type="search" placeholder="Search destination or package..." value={search} onChange={(event) => setSearch(event.target.value)} />
        <div className="package-filters">{['All', 'Domestic', 'International'].map((item) => <button type="button" key={item} className={category === item ? 'filter-active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <select aria-label="Filter by price" value={priceRange} onChange={(event) => setPriceRange(event.target.value)}><option value="all">Any price</option><option value="under-25000">Under ₹25,000</option><option value="25000-50000">₹25,000–₹50,000</option><option value="over-50000">Above ₹50,000</option></select>
        <select aria-label="Filter by trip duration" value={duration} onChange={(event) => setDuration(event.target.value)}><option value="all">Any duration</option><option value="short">Up to 4 days</option><option value="medium">5–6 days</option><option value="long">7+ days</option></select>
        <select aria-label="Sort packages by price" value={sortPrice} onChange={(event) => setSortPrice(event.target.value)}><option value="default">Recommended order</option><option value="low-high">Price: low to high</option><option value="high-low">Price: high to low</option></select>
      </section>
      <p className="results-count" aria-live="polite">Showing {filteredPackages.length} of {packages.length} packages</p>
      {!packages.length ? <div className="empty-favorites"><h2>No travel packages yet</h2><p>New package ideas will appear here soon.</p></div> : filteredPackages.length ? <section className="package-grid">{filteredPackages.map((pkg) => <PackageCard key={pkg.id} pkg={pkg} saved={favorites.some((item) => item.id === pkg.id)} onToggleFavorite={toggleFavorite} />)}</section> : <p className="no-packages">No packages match these filters. Try adjusting your search.</p>}
    </main>
  )
}
