import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const ACCOUNTS_KEY = 'travel-demo-accounts'

async function hashPassword(password) {
  const data = new TextEncoder().encode(password)
  const digest = await window.crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

export default function Register() {
  const navigate = useNavigate()
  const [notice, setNotice] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setNotice('')
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name')).trim()
    const email = String(formData.get('email')).trim().toLowerCase()
    const password = String(formData.get('password'))
    const confirmPassword = String(formData.get('confirmPassword'))

    if (password !== confirmPassword) {
      setNotice('Passwords do not match. Please check and try again.')
      return
    }

    setIsSubmitting(true)
    try {
      const accounts = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '[]')
      if (accounts.some((account) => account.email === email)) {
        setNotice('An account with this email already exists. Please log in instead.')
        return
      }
      const passwordHash = await hashPassword(password)
      accounts.push({ name, email, passwordHash, createdAt: new Date().toISOString() })
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
      navigate('/signin', { replace: true, state: { email, registrationComplete: true } })
    } catch {
      setNotice('Could not save this demo account in this browser. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="signin-page">
      <section className="signin-card">
        <p className="eyebrow dark">START YOUR JOURNEY</p>
        <h1>Create your <em>account.</em></h1>
        <p className="signin-intro">Create a local demo account to continue to the SafarSathi dashboard.</p>
        <form className="signin-form" onSubmit={handleSubmit}>
          <label htmlFor="register-name">Full name</label>
          <input id="register-name" name="name" type="text" autoComplete="name" placeholder="Your name" required />
          <label htmlFor="register-email">Email address</label>
          <input id="register-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
          <label htmlFor="register-password">Create password</label>
          <input id="register-password" name="password" type="password" autoComplete="new-password" minLength="6" placeholder="At least 6 characters" required />
          <label htmlFor="register-confirm-password">Confirm password</label>
          <input id="register-confirm-password" name="confirmPassword" type="password" autoComplete="new-password" minLength="6" placeholder="Enter password again" required />
          <button type="submit" className="signin-submit" disabled={isSubmitting}>{isSubmitting ? 'Creating…' : 'Create account'} <span>↗</span></button>
        </form>
        {notice && <p className="signin-notice" role="alert">{notice}</p>}
        <p className="signin-switch">Already have an account? <Link to="/signin">Login</Link></p>
        <p className="signin-demo-note">Accounts and password hashes stay in this browser only. This frontend demo has no backend and is not production authentication.</p>
      </section>
    </main>
  )
}
