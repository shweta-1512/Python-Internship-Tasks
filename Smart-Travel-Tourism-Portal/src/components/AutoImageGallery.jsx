import { useEffect, useState } from 'react'

const fallbackImage = 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85'

export default function AutoImageGallery({ images = [], alt, className = '' }) {
  const slides = images.length ? images : [fallbackImage]
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (slides.length < 2) return undefined
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length)
    }, 4500)
    return () => window.clearInterval(timer)
  }, [slides.length])

  return (
    <div className={`auto-image-gallery ${className}`} role="region" aria-roledescription="carousel" aria-label={`${alt} photo gallery`}>
      {slides.map((image, index) => (
        <img key={`${image}-${index}`} className={`auto-image-slide${index === activeIndex ? ' active' : ''}`} src={image} alt={index === activeIndex ? alt : ''} aria-hidden={index !== activeIndex} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = fallbackImage }} />
      ))}
      {slides.length > 1 && <div className="auto-image-dots" aria-label="Choose photo">
        {slides.map((image, index) => <button key={`${image}-dot-${index}`} type="button" className={`auto-image-dot${index === activeIndex ? ' active' : ''}`} aria-label={`Show photo ${index + 1} of ${slides.length}`} aria-pressed={index === activeIndex} onClick={() => setActiveIndex(index)} />)}
      </div>}
    </div>
  )
}
