import { useState } from 'react'

const initialForm = { name: '', email: '', destination: '', departure: '', returnDate: '', travelers: '1', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Enter your name.'
    if (!form.email.trim()) nextErrors.email = 'Enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Enter a valid email address.'
    if (!form.destination.trim()) nextErrors.destination = 'Enter a destination.'
    if (!form.departure) nextErrors.departure = 'Choose a departure date.'
    if (!form.returnDate) nextErrors.returnDate = 'Choose a return date.'
    else if (form.departure && form.returnDate < form.departure) nextErrors.returnDate = 'Return date must be after departure.'
    if (!form.travelers || Number(form.travelers) < 1) nextErrors.travelers = 'Enter at least one traveler.'
    if (!form.message.trim()) nextErrors.message = 'Tell us a little about your trip.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) setSubmitted(true)
  }

  if (submitted) {
    return <main className="trip-page"><div className="trip-form-container trip-success"><span>✦</span><h1>Your journey begins here!</h1><p>Thank you, {form.name}. Your travel inquiry is ready.</p><button type="button" onClick={() => { setForm(initialForm); setSubmitted(false) }} className="trip-submit">Submit another inquiry</button></div></main>
  }

  const field = (name, label, control, full = false) => (
    <div className={`trip-field${full ? ' full' : ''}`}>
      <label htmlFor={name}>{label}</label>
      {control}
      {errors[name] && <span className="field-error" id={`${name}-error`} role="alert">{errors[name]}</span>}
    </div>
  )
  const describedBy = (name) => errors[name] ? `${name}-error` : undefined

  return (
    <main className="trip-page">
      <div className="trip-form-container">
        <p className="eyebrow"><span /> LET'S PLAN YOUR JOURNEY</p>
        <h1>Plan your <em>dream trip.</em></h1>
        <p className="trip-subtitle">Tell us a little about your dream getaway and start planning your next adventure.</p>
        <form onSubmit={handleSubmit} className="trip-form" noValidate>
          {field('name', 'Full name', <input id="name" name="name" autoComplete="name" value={form.name} onChange={handleChange} aria-invalid={Boolean(errors.name)} aria-describedby={describedBy('name')} />)}
          {field('email', 'Email address', <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} aria-describedby={describedBy('email')} />)}
          {field('destination', 'Destination', <input id="destination" name="destination" value={form.destination} onChange={handleChange} aria-invalid={Boolean(errors.destination)} aria-describedby={describedBy('destination')} />, true)}
          {field('departure', 'Departure date', <input id="departure" name="departure" type="date" value={form.departure} onChange={handleChange} aria-invalid={Boolean(errors.departure)} aria-describedby={describedBy('departure')} />)}
          {field('returnDate', 'Return date', <input id="returnDate" name="returnDate" type="date" min={form.departure || undefined} value={form.returnDate} onChange={handleChange} aria-invalid={Boolean(errors.returnDate)} aria-describedby={describedBy('returnDate')} />)}
          {field('travelers', 'Number of travelers', <input id="travelers" name="travelers" type="number" min="1" value={form.travelers} onChange={handleChange} aria-invalid={Boolean(errors.travelers)} aria-describedby={describedBy('travelers')} />)}
          {field('message', 'Trip details or message', <textarea id="message" name="message" rows="4" value={form.message} onChange={handleChange} aria-invalid={Boolean(errors.message)} aria-describedby={describedBy('message')} />, true)}
          <button type="submit" className="trip-submit">Submit trip inquiry ↗</button>
        </form>
      </div>
    </main>
  )
}
