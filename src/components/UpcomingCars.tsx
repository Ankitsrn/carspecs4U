import { carsData } from '../data/cars'
import CarCard from './CarCard'
import './UpcomingCars.css'

export default function UpcomingCars() {
  const upcomingCars = carsData.filter(car => car.status === 'upcoming')

  return (
    <section className="upcoming-cars">
      <div className="section-container">
        <div className="section-header">
          <h2>🚀 Upcoming & Recently Launched</h2>
          <p>Stay updated with the latest car launches and announcements</p>
        </div>

        <div className="upcoming-grid">
          {upcomingCars.length > 0 ? (
            upcomingCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))
          ) : (
            <p className="no-data">No upcoming cars at the moment</p>
          )}
        </div>
      </div>
    </section>
  )
}
