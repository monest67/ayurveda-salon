import { useCallback, useEffect, useState } from 'react'
import { siteConfig } from './config/siteConfig'
import { useRevealObserver } from './hooks/useReveal'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import PricesStrip from './components/PricesStrip'
import Ritual from './components/Ritual'
import BookingSteps from './components/BookingSteps'
import BookingForm from './components/BookingForm'
import type { ServiceRequest } from './components/BookingForm'
import FAQ from './components/FAQ'
import Contacts from './components/Contacts'
import Footer from './components/Footer'
import MobileBar from './components/MobileBar'
import PrivacyPage from './components/PrivacyPage'

type Route = 'home' | 'privacy'

const getRoute = (): Route =>
  window.location.hash.startsWith('#/privacy') ? 'privacy' : 'home'

function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}

export default function App() {
  const [route, setRoute] = useState<Route>(getRoute)
  const [menuOpen, setMenuOpen] = useState(false)
  const [requestedService, setRequestedService] = useState<ServiceRequest | null>(null)
  const [bookingInView, setBookingInView] = useState(false)

  useRevealObserver([route])

  useEffect(() => {
    const onHash = () => {
      setRoute(getRoute())
      setMenuOpen(false)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    document.title =
      route === 'privacy'
        ? `Политика конфиденциальности — ${siteConfig.brandName}`
        : `${siteConfig.brandName} — ${siteConfig.brandTagline} | Аюрведический массаж и SPA-ритуалы`

    if (route === 'privacy') {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }
    const hash = window.location.hash.replace('#', '')
    if (hash && !hash.startsWith('/')) {
      requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(hash)))
    }
  }, [route])

  useEffect(() => {
    if (route !== 'home') {
      setBookingInView(false)
      return
    }
    const el = document.getElementById('booking')
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      ([entry]) => setBookingInView(entry.isIntersecting),
      { threshold: 0.12 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [route])

  const handleBook = useCallback((serviceId?: string) => {
    setMenuOpen(false)
    if (serviceId) setRequestedService({ id: serviceId, at: Date.now() })
    if (getRoute() === 'privacy') {
      window.location.hash = '#booking'
    } else {
      scrollToId('booking')
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">К основному содержимому</a>
      <Header onBook={handleBook} menuOpen={menuOpen} onMenuToggle={setMenuOpen} />

      {route === 'privacy' ? (
        <PrivacyPage />
      ) : (
        <main id="main">
          <Hero onBook={handleBook} />
          <About />
          <Services onBook={handleBook} />
          <PricesStrip onBook={handleBook} />
          <Ritual onBook={handleBook} />
          <BookingSteps />
          <BookingForm requestedService={requestedService} />
          <FAQ />
          <Contacts onBook={handleBook} />
        </main>
      )}

      <Footer />
      <MobileBar
        hidden={route !== 'home' || menuOpen || bookingInView}
        onBook={() => handleBook()}
      />
    </>
  )
}