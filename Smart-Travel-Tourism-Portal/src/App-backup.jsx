import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Contact from './pages/Contact.jsx'
import Destinations from './pages/Destinations.jsx'
import './styles/app.css'

function Placeholder({ title }) {
  return (
    <main className="placeholder">
      <h1>{title}</h1>
      <p>Explore this section in upcoming project tasks.</p>
    </main>
  )
}

export default function App() {
  return (
    <div className="app-shell">
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/packages" element={<Placeholder title="Travel Packages" />} />
        <Route path="/favorites" element={<Placeholder title="Your Favorites" />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Placeholder title="Page not found" />} />
      </Routes>

      <Footer />
    </div>
  )
}
