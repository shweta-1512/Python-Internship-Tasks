import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import destinations from '../data/destinations.json'
import packages from '../data/packages.json'

const stories = [
  { quote: 'The little details made the trip feel like it was made for us. We came home with a camera full of memories.', name: 'Aarav & Mira · sample', trip: 'Bali escape' },
  { quote: 'Waking up beside Dal Lake was unforgettable. The guide helped us plan at a relaxed pace.', name: 'Riya S. · sample', trip: 'Kashmir journey' },
  { quote: 'A lovely way to find a place we had not thought of. The houseboat days were our favourite.', name: 'The Mehta family · sample', trip: 'Kerala getaway' },
  { quote: 'The city ideas helped us find our own pace. Jaipur’s colours and evening walks were a highlight.', name: 'Kabir P. · sample', trip: 'Jaipur break' },
  { quote: 'We saved a few options, compared the details, and found a trip that felt just right.', name: 'Anaya R. · sample', trip: 'Goa getaway' },
  { quote: 'The mountain views were every bit as beautiful as we imagined. We would happily go again.', name: 'Dev & Nisha · sample', trip: 'Swiss adventure' },
  { quote: 'From the skyline to the old souks, every day had something different to discover.', name: 'Ishaan K. · sample', trip: 'Dubai explorer' },
  { quote: 'The temples, food, and island scenery made this a trip we still talk about at dinner.', name: 'Tara M. · sample', trip: 'Thailand discovery' },
  { quote: 'A peaceful escape with beautiful views and no need to rush from one place to the next.', name: 'Neel & Sana · sample', trip: 'Bali escape' },
  { quote: 'We found a mix of famous sights and quiet corners that made the whole visit feel personal.', name: 'Maya P. · sample', trip: 'Kyoto journey' },
  { quote: 'Sunset by the water was the moment we all picked as our favourite memory.', name: 'The Shah family · sample', trip: 'Amalfi coast' },
  { quote: 'It was easy to picture the trip before we went. The details made planning feel simple.', name: 'Arjun V. · sample', trip: 'Paris break' },
]

const reviewSlides = [...stories, ...stories.slice(0, 3)]

export default function About() {
  const [activeReview, setActiveReview] = useState(0)
  const [reviewOffset, setReviewOffset] = useState(0)
  const [animateReviews, setAnimateReviews] = useState(true)
  const reviewTrack = useRef(null)

  useEffect(() => {
    const timer = window.setInterval(() => setActiveReview((current) => current + 1), 4200)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const updateOffset = () => {
      const card = reviewTrack.current?.querySelector('.about-review-card')
      if (!card) return
      const trackStyles = window.getComputedStyle(reviewTrack.current)
      const gap = Number.parseFloat(trackStyles.columnGap || trackStyles.gap) || 0
      setReviewOffset((card.getBoundingClientRect().width + gap) * activeReview)
    }
    updateOffset()
    window.addEventListener('resize', updateOffset)
    return () => window.removeEventListener('resize', updateOffset)
  }, [activeReview])

  function finishReviewSlide() {
    if (activeReview !== stories.length) return
    setAnimateReviews(false)
    setActiveReview(0)
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => setAnimateReviews(true)))
  }

  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-copy">
          <p className="eyebrow dark">THE STORY BEHIND SAFARSATHI</p>
          <h1>Every journey has a story. <em>Let’s find yours.</em></h1>
          <p>SafarSathi brings inspiring places and thoughtfully picked trip ideas together, so planning your next escape feels like part of the adventure.</p>
          <div className="hero-actions"><Link to="/destinations" className="primary-btn">Find your next place ↗</Link><Link to="/packages" className="text-btn">Explore trip ideas →</Link></div>
        </div>
        <div className="about-hero-art" role="img" aria-label="A scenic mountain lake at sunrise"><span>GO WHERE<br/>YOU FEEL<br/>MOST ALIVE.</span><small>YOUR NEXT CHAPTER AWAITS</small></div>
      </section>

      <section className="about-intro">
        <p className="eyebrow dark">A LITTLE ABOUT US</p>
        <h2>Made for the curious, the spontaneous, and the <em>“let’s go”</em> people.</h2>
        <p>We believe travel is more than ticking places off a list. It is a sunrise you still remember, a turn down an unfamiliar lane, and the people who make a place feel special. SafarSathi helps you discover those possibilities and shape an idea into a journey.</p>
      </section>

      <section className="about-values">
        <article><span>✦</span><h3>Find your kind of place</h3><p>Browse destination inspiration, from peaceful backwaters to lively city streets.</p></article>
        <article><span>⌖</span><h3>Plan at your pace</h3><p>Compare trip ideas, explore the details, and save the journeys you love.</p></article>
        <article><span>♡</span><h3>Make it yours</h3><p>Tell us what you have in mind with a simple trip inquiry, then keep dreaming.</p></article>
      </section>

      <section className="about-stats" aria-label="SafarSathi travel collection">
        <div><strong>{destinations.length}+</strong><span>places to discover</span></div>
        <div><strong>{packages.length}+</strong><span>sample trip ideas</span></div>
        <div><strong>∞</strong><span>ways to make it yours</span></div>
      </section>

      <section className="about-reviews">
        <div className="about-section-heading"><div><p className="eyebrow dark">NOTES FROM THE ROAD</p><h2>A few little <em>travel stories.</em></h2></div><span className="sample-note">Illustrative sample reviews</span></div>
        <div className="about-review-slider" role="region" aria-roledescription="carousel" aria-label="Sample traveler reviews">
          <div ref={reviewTrack} className={`about-review-track${animateReviews ? '' : ' no-transition'}`} style={{ transform: `translateX(-${reviewOffset}px)` }} onTransitionEnd={finishReviewSlide} aria-live="polite">
            {reviewSlides.map((story, index) => <article className="about-review-card" key={`${story.name}-${index}`} aria-hidden={index >= stories.length}><div className="review-stars" aria-label="Five out of five sample stars">★★★★★</div><blockquote>“{story.quote}”</blockquote><strong>{story.name}</strong><span>Sample traveler · {story.trip}</span></article>)}
          </div>
          <div className="about-review-dots" aria-label="Choose a sample review">{stories.map((story, index) => <button key={story.name} type="button" className={activeReview % stories.length === index ? 'active' : ''} aria-label={`Show sample review ${index + 1}`} aria-pressed={activeReview % stories.length === index} onClick={() => setActiveReview(index)} />)}</div>
        </div>
      </section>

      <section className="about-demo-note"><span>✦</span><p>SafarSathi is a frontend travel portal. Destination and package information is local sample data; favorites stay in your browser, and trip inquiries show a confirmation on this device.</p></section>
      <section className="about-cta"><p className="eyebrow">YOUR STORY STARTS HERE</p><h2>So, where have you been dreaming of?</h2><Link to="/contact" className="about-cta-button">Let’s plan a trip ↗</Link></section>
    </main>
  )
}
