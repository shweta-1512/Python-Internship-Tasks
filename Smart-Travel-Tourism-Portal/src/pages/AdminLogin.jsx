import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import Brand from '../components/Brand.jsx'

const DEMO_EMAIL = 'admin@safarsathi.com'
const DEMO_PASSWORD = 'admin123'

export default function AdminLogin({ admin, onLogin }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [email, setEmail] = useState(DEMO_EMAIL)
  const [password, setPassword] = useState(DEMO_PASSWORD)
  const [error, setError] = useState('')

  if (admin) return <Navigate to="/admin" replace />

  function handleSubmit(event) {
    event.preventDefault()
    if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      setError('Those demo credentials do not match. Check the details below and try again.')
      return
    }
    onLogin({ email: DEMO_EMAIL, name: 'Portal Admin', signedInAt: new Date().toISOString() })
    navigate(location.state?.from || '/admin', { replace: true })
  }

  return (
    <main className="admin-login-page">
      <section className="admin-login-card">
        <Brand to="/" className="admin-login-brand" />
        <p className="admin-eyebrow">SMART TRAVEL · ADMINISTRATION</p>
        <h1>Welcome <em>back.</em></h1>
        <p className="admin-login-copy">Sign in to manage destinations, journeys and portal content.</p>
        <form className="admin-login-form" onSubmit={handleSubmit}>
          <label htmlFor="admin-email">Admin email</label>
          <input id="admin-email" type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <label htmlFor="admin-password">Password</label>
          <input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          {error && <p className="admin-login-error" role="alert">{error}</p>}
          <button type="submit" className="admin-login-submit">Sign in to Admin <span>↗</span></button>
        </form>
        <div className="admin-demo-credentials"><strong>Demo access</strong><span>{DEMO_EMAIL}</span><span>{DEMO_PASSWORD}</span></div>
        <p className="admin-login-disclaimer">Frontend demo only. This local login is not production security.</p>
      </section>
    </main>
  )
}

