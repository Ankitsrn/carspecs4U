import { useState, useEffect } from 'react'
import './SmartSearch.css'
import type { Car } from '../types'
import { loadCarsFromCSVs } from '../data/csvLoader'
import { searchCars } from '../api/carsApi'
import CarCard from './CarCard'

export default function SmartSearch() {
  const [filters, setFilters] = useState({
    budget: '',
    fuelType: '',
    bodyType: '',
    transmission: '',
  })

  const [dataset, setDataset] = useState<Car[]>([])
  const [results, setResults] = useState<Car[]>([])
  const [loading, setLoading] = useState(false)

  const budgets = ['Under ₹10L', '₹10-20L', '₹15-25L', '₹25L+']
  const fuelTypes = ['Petrol', 'Diesel', 'Electric', 'Hybrid']
  const bodyTypes = ['Sedan', 'SUV', 'Hatchback', 'Compact SUV']
  const transmissions = ['Manual', 'Automatic', 'CVT']

  useEffect(() => {
    let mounted = true
    setLoading(true)

    const tryLoad = async () => {
      // If an API base URL is configured, try the API first
      const apiBase = import.meta.env.VITE_CARS_API_BASE as string | undefined
      if (apiBase) {
        const apiCars = await searchCars({})
        if (mounted && apiCars && apiCars.length > 0) {
          setDataset(apiCars)
          setResults(apiCars.slice(0, 12))
          setLoading(false)
          return
        }
        // if API returns nothing, fall back to CSV below
      }

      try {
        const cars = await loadCarsFromCSVs()
        if (!mounted) return
        setDataset(cars)
        setResults(cars.slice(0, 12))
      } finally {
        if (mounted) setLoading(false)
      }
    }

    tryLoad()

    return () => {
      mounted = false
    }
  }, [])

  return (
    <section className="smart-search">
      <div className="search-container">
        <h2>Find Your Perfect Car</h2>
        <div className="filter-grid">
          <div className="filter-group">
            <label>Budget</label>
            <select 
              value={filters.budget}
              onChange={(e) => setFilters({ ...filters, budget: e.target.value })}
            >
              <option value="">Select Budget</option>
              {budgets.map((budget) => (
                <option key={budget} value={budget}>{budget}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Fuel Type</label>
            <select 
              value={filters.fuelType}
              onChange={(e) => setFilters({ ...filters, fuelType: e.target.value })}
            >
              <option value="">Select Fuel Type</option>
              {fuelTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Body Type</label>
            <select 
              value={filters.bodyType}
              onChange={(e) => setFilters({ ...filters, bodyType: e.target.value })}
            >
              <option value="">Select Body Type</option>
              {bodyTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Transmission</label>
            <select 
              value={filters.transmission}
              onChange={(e) => setFilters({ ...filters, transmission: e.target.value })}
            >
              <option value="">Select Transmission</option>
              {transmissions.map((trans) => (
                <option key={trans} value={trans}>{trans}</option>
              ))}
            </select>
          </div>

          <button
            className="search-filter-btn"
            onClick={() => {
              // apply filters to dataset
              const filtered = dataset.filter((car) => {
                // budget
                if (filters.budget) {
                  const p = car.priceRange[0]
                  if (filters.budget === 'Under ₹10L' && !(p > 0 && p < 1000000)) return false
                  if (filters.budget === '₹10-20L' && !(p >= 1000000 && p <= 2000000)) return false
                  if (filters.budget === '₹15-25L' && !(p >= 1500000 && p <= 2500000)) return false
                  if (filters.budget === '₹25L+' && !(p >= 2500000)) return false
                }

                if (filters.fuelType) {
                  if (!car.fuelType || !car.fuelType.toLowerCase().includes(filters.fuelType.toLowerCase())) return false
                }

                if (filters.bodyType) {
                  if (!car.bodyType || !car.bodyType.toLowerCase().includes(filters.bodyType.toLowerCase())) return false
                }

                if (filters.transmission) {
                  if (!car.transmission || !car.transmission.toLowerCase().includes(filters.transmission.toLowerCase())) return false
                }

                return true
              })
              setResults(filtered.slice(0, 50))
            }}
          >
            Apply Filters
          </button>
        </div>
      </div>
      <div className="search-results section-container">
        {loading ? (
          <p>Loading dataset...</p>
        ) : (
          <>
            <p style={{ margin: '12px 0', color: '#666' }}>{results.length} results</p>
            <div className="results-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
              {results.map((c) => (
                <CarCard key={c.id} car={c} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
