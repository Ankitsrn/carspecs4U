import { useState } from 'react'
import { carsData } from '../data/cars'
import CarCard from './CarCard'
import './TrendingCars.css'

export default function TrendingCars() {
  const [scrollPos, setScrollPos] = useState(0)
  const trendingCars = carsData.filter(car => car.status === 'launched').slice(0, 6)

  const scroll = (direction: 'left' | 'right') => {
    const carousel = document.querySelector('.carousel-container')
    if (carousel) {
      const scrollAmount = 350
      const newPos = direction === 'left' 
        ? Math.max(0, scrollPos - scrollAmount)
        : scrollPos + scrollAmount
      carousel.scrollLeft = newPos
      setScrollPos(newPos)
    }
  }

  return (
    <section className="trending-cars">
      <div className="section-container">
        <div className="section-header">
          <h2>🔥 Trending Cars</h2>
          <p>Most searched and popular cars this month</p>
        </div>

        <div className="carousel-wrapper">
          <button className="carousel-btn prev" onClick={() => scroll('left')}>❮</button>
          
          <div className="carousel-container">
            {trendingCars.map((car) => (
              <div key={car.id} className="carousel-item">
                <CarCard car={car} />
              </div>
            ))}
          </div>

          <button className="carousel-btn next" onClick={() => scroll('right')}>❯</button>
        </div>
      </div>
    </section>
  )
}
