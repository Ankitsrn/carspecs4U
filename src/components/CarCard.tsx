import type { Car } from '../types'
import './CarCard.css'

interface CarCardProps {
  car: Car
}

export default function CarCard({ car }: CarCardProps) {
  const priceInLakhs = ((car.priceRange[0] + car.priceRange[1]) / 2 / 100000).toFixed(1)

  return (
    <div className="car-card">
      <div className="car-image">
        <img src={car.image} alt={car.name} />
        {car.status === 'upcoming' && <div className="badge upcoming">Upcoming</div>}
        {car.status === 'popular' && <div className="badge popular">Popular</div>}
      </div>
      
      <div className="car-info">
        <h3>{car.name}</h3>
        
        <div className="car-specs">
          <span>{car.fuelType}</span>
          <span>{car.transmission}</span>
          <span>{car.bodyType}</span>
        </div>

        <div className="car-details">
          <div className="detail">
            <span className="label">Mileage</span>
            <span className="value">{car.mileage} km/l</span>
          </div>
          <div className="detail">
            <span className="label">Engine</span>
            <span className="value">{car.engine}</span>
          </div>
        </div>

        <div className="car-footer">
          <div className="price">
            <span className="currency">₹</span>
            <span className="amount">{priceInLakhs}L</span>
          </div>
          <div className="rating">
            <span className="stars">★ {car.rating}</span>
            <span className="count">({car.reviews})</span>
          </div>
        </div>

        <button
          className="btn-learn"
          onClick={() => {
            try {
              window.dispatchEvent(new CustomEvent('car-selected', { detail: car }))
            } catch {
              // fallback: navigate to hash with id
              window.location.hash = `#car-${car.id}`
            }
          }}
        >
          Learn More
        </button>
      </div>
    </div>
  )
}
