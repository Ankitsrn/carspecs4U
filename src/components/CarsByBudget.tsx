import { carsData, budgetRanges } from '../data/cars'
import CarCard from './CarCard'
import './CarsByBudget.css'

export default function CarsByBudget() {
  return (
    <section className="cars-by-budget">
      <div className="section-container">
        <div className="section-header">
          <h2>💰 Cars by Budget</h2>
          <p>Find the perfect car within your price range</p>
        </div>

        <div className="budget-tabs">
          {budgetRanges.map((range) => {
            const carsInBudget = carsData.filter(car => car.budget === range.id).slice(0, 4)
            
            return (
              <div key={range.id} className="budget-tab">
                <h3>{range.label}</h3>
                <div className="cars-grid">
                  {carsInBudget.map((car) => (
                    <CarCard key={car.id} car={car} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
