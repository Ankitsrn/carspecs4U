import { carsData } from '../data/cars'
import './CarsByBrand.css'

export default function CarsByBrand() {
  const uniqueBrands = [...new Set(carsData.map(car => car.brand))]

  return (
    <section className="cars-by-brand">
      <div className="section-container">
        <div className="section-header">
          <h2>🏢 Explore by Brand</h2>
          <p>Browse cars from your favorite manufacturers</p>
        </div>

        <div className="brands-grid">
          {uniqueBrands.map((brand) => {
            const carsOfBrand = carsData.filter(car => car.brand === brand).slice(0, 1)
            
            return (
              <div key={brand} className="brand-card">
                <div className="brand-name">{brand}</div>
                {carsOfBrand.length > 0 && (
                  <div className="brand-cars">
                    {carsOfBrand.map((car) => (
                      <div key={car.id} className="brand-car-item">
                        <img src={car.image} alt={car.name} />
                        <p>{car.name}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
