import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import SmartSearch from './components/SmartSearch'
import TrendingCars from './components/TrendingCars'
import CarsByBudget from './components/CarsByBudget'
import CarsByBrand from './components/CarsByBrand'
import ComparisonSection from './components/ComparisonSection'
import UpcomingCars from './components/UpcomingCars'
import Reviews from './components/Reviews'
import NewsSection from './components/NewsSection'
import Footer from './components/Footer'

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCar, setSelectedCar] = useState<any | null>(null)

  useEffect(() => {
    const sections = document.querySelectorAll('section')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    sections.forEach((s) => observer.observe(s))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handler = (e: Event) => {
      const ce = e as CustomEvent
      if (ce?.detail) setSelectedCar(ce.detail)
    }
    window.addEventListener('car-selected', handler as EventListener)
    return () => window.removeEventListener('car-selected', handler as EventListener)
  }, [])

  return (
    <div className="app">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <Hero />
      <SmartSearch />
      <TrendingCars />
      <CarsByBudget />
      <CarsByBrand />
      <ComparisonSection />
      <UpcomingCars />
      <Reviews />
      <NewsSection />
      <Footer />
      {selectedCar && (
        // lazy import component to avoid circulars
        <React.Suspense fallback={null}>
          <CarDetailLoader car={selectedCar} onClose={() => setSelectedCar(null)} />
        </React.Suspense>
      )}
    </div>
  )
}

// Lazy-load the CarDetail page to keep bundle small
import React from 'react'
const CarDetail = React.lazy(() => import('./pages/CarDetail'))
function CarDetailLoader(props: any) { return <CarDetail {...props} /> }

export default App
