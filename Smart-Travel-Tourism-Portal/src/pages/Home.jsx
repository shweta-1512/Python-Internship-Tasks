import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import destinations from '../data/destinations.json'
import packages from '../data/packages.json'
import PackageCard from '../components/PackageCard.jsx'

const heroSlides = [
  { slug: 'swiss-alps', caption: 'Somewhere beyond the ordinary.' },
  { slug: 'bali', caption: 'Find your rhythm by the water.' },
  { slug: 'amalfi-coast', caption: 'Take the scenic way.' },
].map((slide) => ({ ...destinations.find((place) => place.slug === slide.slug), ...slide }))

export default function Home({ favoriteDestinationIds = [], toggleDestinationFavorite = () => {}, favorites = [], toggleFavorite = () => {} }) {
  const [activeSlide, setActiveSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [paused])

  const showSlide = (index) => setActiveSlide((index + heroSlides.length) % heroSlides.length)
  const currentSlide = heroSlides[activeSlide]
  const featuredDestinations = destinations.slice(0, 6)
  const popularPackages = packages.slice(0, 3)
  const categories = [
    { title: 'Coastal escapes', icon: '⌁', text: 'Beaches, islands and sunsets', link: '/destinations?region=Asia' },
    { title: 'Mountain retreats', icon: '△', text: 'Fresh air and scenic trails', link: '/destinations?region=Europe' },
    { title: 'Culture & heritage', icon: '✳', text: 'Stories, cuisine and old towns', link: '/destinations' },
    { title: 'Curated packages', icon: '↗', text: 'Ready-made trips for every mood', link: '/packages' },
  ]

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow"><span /> YOUR NEXT JOURNEY STARTS HERE</p>
          <h1>Collect moments.<br/><em>Discover places.</em></h1>
          <p className="hero-description">Find the places that make you feel alive. Curated escapes, unforgettable landscapes and little moments worth travelling for.</p>
          <div className="hero-actions">
            <Link to="/destinations" className="primary-btn">Explore destinations <span>↗</span></Link>
            <Link to="/packages" className="text-btn">Browse journeys <span>→</span></Link>
          </div>
          <div className="hero-meta"><span><i>✦</i> Carefully curated</span><span><i>◎</i> Made for explorers</span></div>
        </div>
        <div className="hero-image" role="region" aria-roledescription="carousel" aria-label="Featured destinations" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          {heroSlides.map((slide, index) => (
            <img key={slide.slug} className={`hero-slide-image${index === activeSlide ? ' active' : ''}`} src={slide.image} alt={index === activeSlide ? `${slide.name}, ${slide.location}` : ''} aria-hidden={index !== activeSlide} />
          ))}
          <div className="image-caption"><span><i /> FEATURED ESCAPE · 0{activeSlide + 1}</span><strong key={currentSlide.slug}>{currentSlide.caption}</strong><Link to={`/destinations/${currentSlide.slug}`}>Discover {currentSlide.name} <b>↗</b></Link></div>
          <div className="hero-carousel-controls" aria-label="Choose featured destination">
            {heroSlides.map((slide, index) => <button key={slide.slug} type="button" className={`hero-dot${index === activeSlide ? ' active' : ''}`} aria-label={`Show ${slide.name}`} aria-pressed={index === activeSlide} onClick={() => showSlide(index)} />)}
          </div>
        </div>
        <div className="hero-side-note">TRAVEL · EXPLORE · REPEAT</div>
      </section>
      <section className="dashboard-stats" aria-label="Travel portal highlights">
        <div className="dashboard-stat"><strong>{destinations.length}</strong><span>destinations to explore</span></div>
        <div className="dashboard-stat"><strong>{packages.length}</strong><span>curated travel packages</span></div>
        <div className="dashboard-stat"><strong>{new Set(destinations.map((place) => place.region).filter(Boolean)).size}</strong><span>regions to discover</span></div>
        <Link to="/favorites" className="dashboard-stat dashboard-stat-link"><strong>{favoriteDestinationIds.length + favorites.length}</strong><span>saved journeys <b>↗</b></span></Link>
      </section>
      <section className="explore-section home-featured-section">
        <div className="section-heading">
          <div><p className="eyebrow dark">HANDPICKED FOR YOUR NEXT ESCAPE</p><h2>Featured <em>destinations.</em></h2></div>
          <Link to="/destinations" className="text-btn dark-btn">View all destinations ↗</Link>
        </div>
        {featuredDestinations.length ? <div className="destination-grid">
          {featuredDestinations.map((place, index) => (
            <article className={`destination-card card-${index}`} key={place.slug}>
              <img src={place.image} alt={`${place.name}, ${place.country}`} loading="lazy" />
              <button className={`destination-favorite-btn${favoriteDestinationIds.includes(place.slug) ? ' saved' : ''}`} type="button" aria-label={`${favoriteDestinationIds.includes(place.slug) ? 'Remove' : 'Add'} ${place.name} ${favoriteDestinationIds.includes(place.slug) ? 'from' : 'to'} favorites`} aria-pressed={favoriteDestinationIds.includes(place.slug)} title={favoriteDestinationIds.includes(place.slug) ? 'Remove from favorites' : 'Add to favorites'} onClick={() => toggleDestinationFavorite(place.slug)}>{favoriteDestinationIds.includes(place.slug) ? '♥' : '♡'}</button>
              <div className="card-overlay"><span>{place.country}</span><h3>{place.name}</h3><p>{place.description}</p><Link to={`/destinations/${place.slug}`} className="destination-plan-btn">View details ↗</Link></div>
              <span className="card-number">{String(index + 1).padStart(2, '0')}</span>
            </article>
          ))}
        </div> : <p className="no-destinations">Destinations will be added soon.</p>}
      </section>
      <section className="category-section">
        <div className="section-heading"><div><p className="eyebrow dark">PICK YOUR KIND OF GETAWAY</p><h2>Travel by <em>mood.</em></h2></div><Link to="/destinations" className="text-btn dark-btn">Explore the map ↗</Link></div>
        <div className="category-grid">{categories.map((category) => <Link className="category-card" to={category.link} key={category.title}><span className="category-icon">{category.icon}</span><span><strong>{category.title}</strong><small>{category.text}</small></span><b className="category-arrow">↗</b></Link>)}</div>
      </section>
      <section className="popular-section">
        <div className="section-heading"><div><p className="eyebrow dark">TRIPS WORTH SAVING</p><h2>Popular <em>packages.</em></h2></div><Link to="/packages" className="text-btn dark-btn">Browse all packages ↗</Link></div>
        {popularPackages.length ? <div className="package-grid">{popularPackages.map((pkg) => <PackageCard key={pkg.id} pkg={pkg} saved={favorites.some((item) => item.id === pkg.id)} onToggleFavorite={toggleFavorite} />)}</div> : <p className="no-packages">New travel packages are coming soon.</p>}
      </section>
      <section className="home-promo"><div><p className="eyebrow">A LITTLE INSPIRATION</p><h2>Your next story<br/><em>starts somewhere.</em></h2><p>Tell us what kind of escape you have in mind and we’ll help you find a place to begin.</p><Link to="/contact" className="promo-btn">Plan your trip ↗</Link></div><div className="promo-note"><span>✳</span><strong>Take the long way.<br/>Keep the good memories.</strong></div></section>
      <section className="intro-strip">
        <span className="strip-star">✳</span><p>Every journey begins with a <em>curiosity.</em></p><Link to="/contact">Let's plan yours ↗</Link>
      </section>
    </main>
  )
}




