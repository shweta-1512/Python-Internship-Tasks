import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const DEMO_EMAIL = 'admin@safarsathi.com'
const DEMO_PASSWORD = 'admin123'
const ACCOUNTS_KEY = 'travel-demo-accounts'

async function hashPassword(password) {
  const data = new TextEncoder().encode(password)
  const digest = await window.crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

export default function SignIn({ onLogin }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [email, setEmail] = useState(location.state?.email || '')
  const [password, setPassword] = useState('')
  const [notice, setNotice] = useState(location.state?.registrationComplete ? 'Account created. Sign in with the email and password you registered.' : '')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitting(true)
    setNotice('')

    try {
      const normalizedEmail = email.trim().toLowerCase()
      let account = null
      if (normalizedEmail === DEMO_EMAIL && password === DEMO_PASSWORD) {
        account = { email: DEMO_EMAIL, name: 'Portal Admin' }
      } else {
        const accounts = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '[]')
        const passwordHash = await hashPassword(password)
        account = accounts.find((item) => item.email === normalizedEmail && item.passwordHash === passwordHash)
      }

      if (!account) {
        setNotice('Email or password is incorrect. Create an account first or check your login details.')
        return
      }

      onLogin({ email: account.email, name: account.name || 'SafarSathi Member', signedInAt: new Date().toISOString() })
      navigate('/admin', { replace: true })
    } catch {
      setNotice('Login could not be completed. Please try again in this browser.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="signin-page">
      <section className="signin-card">
        <p className="eyebrow dark">WELCOME BACK</p>
        <h1>Login to <em>SafarSathi.</em></h1>
        <p className="signin-intro">Enter your login details to continue to the dashboard.</p>
        <form className="signin-form" onSubmit={handleSubmit}>
          <label htmlFor="signin-email">Email address</label>
          <input id="signin-email" name="email" type="email" autoComplete="username" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <label htmlFor="signin-password">Password</label>
          <input id="signin-password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          <button type="submit" className="signin-submit" disabled={isSubmitting}>{isSubmitting ? 'Checking…' : 'Login'} <span>↗</span></button>
        </form>
        {notice && <p className="signin-notice" role="status">{notice}</p>}
        <p className="signin-switch">New to SafarSathi? <Link to="/register">Create an account</Link></p>
        <div className="signin-demo-note"><strong>Demo login</strong><br />{DEMO_EMAIL}<br />{DEMO_PASSWORD}<br />Created accounts stay in this browser and open the demo dashboard. Frontend-only; not production authentication.</div>
        <Link to="/" className="signin-back">← Back to exploring</Link>
      </section>
    </main>
  )
}
