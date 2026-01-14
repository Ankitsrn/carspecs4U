import { useState } from 'react'
import { carsData } from '../data/cars'
import './ComparisonSection.css'

export default function ComparisonSection() {
  const [selectedCars, setSelectedCars] = useState([carsData[0], carsData[1]])
  const [showDropdown, setShowDropdown] = useState(false)

  const selectCar = (index: number, car: any) => {
    const newSelection = [...selectedCars]
    newSelection[index] = car
    setSelectedCars(newSelection)
  }

  return (
    <section className="comparison">
      <div className="section-container">
        <div className="section-header">
          <h2>⚖️ Compare Specifications</h2>
          <p>Compare features and specs of different cars side by side</p>
        </div>

        <div className="comparison-selector">
          {[0, 1].map((index) => (
            <div key={index} className="selector">
              <div className="selected-car">
                <img src={selectedCars[index].image} alt={selectedCars[index].name} />
                <h4>{selectedCars[index].name}</h4>
              </div>
              <button 
                className="change-btn"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                Change Car
              </button>
              {showDropdown && (
                <div className="dropdown">
                  {carsData.map((car) => (
                    <div 
                      key={car.id}
                      className="dropdown-item"
                      onClick={() => {
                        selectCar(index, car)
                        setShowDropdown(false)
                      }}
                    >
                      {car.name}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="comparison-table">
          <table>
            <tbody>
              <tr>
                <td className="spec-name">Price Range</td>
                <td>₹{(selectedCars[0].priceRange[0]/100000).toFixed(1)}L - ₹{(selectedCars[0].priceRange[1]/100000).toFixed(1)}L</td>
                <td>₹{(selectedCars[1].priceRange[0]/100000).toFixed(1)}L - ₹{(selectedCars[1].priceRange[1]/100000).toFixed(1)}L</td>
              </tr>
              <tr>
                <td className="spec-name">Engine</td>
                <td>{selectedCars[0].engine}</td>
                <td>{selectedCars[1].engine}</td>
              </tr>
              <tr>
                <td className="spec-name">Power</td>
                <td>{selectedCars[0].power}</td>
                <td>{selectedCars[1].power}</td>
              </tr>
              <tr>
                <td className="spec-name">Torque</td>
                <td>{selectedCars[0].torque}</td>
                <td>{selectedCars[1].torque}</td>
              </tr>
              <tr>
                <td className="spec-name">Mileage</td>
                <td>{selectedCars[0].mileage} km/l</td>
                <td>{selectedCars[1].mileage} km/l</td>
              </tr>
              <tr>
                <td className="spec-name">Fuel Type</td>
                <td>{selectedCars[0].fuelType}</td>
                <td>{selectedCars[1].fuelType}</td>
              </tr>
              <tr>
                <td className="spec-name">Transmission</td>
                <td>{selectedCars[0].transmission}</td>
                <td>{selectedCars[1].transmission}</td>
              </tr>
              <tr>
                <td className="spec-name">Body Type</td>
                <td>{selectedCars[0].bodyType}</td>
                <td>{selectedCars[1].bodyType}</td>
              </tr>
              <tr>
                <td className="spec-name">Rating</td>
                <td>⭐ {selectedCars[0].rating}/5</td>
                <td>⭐ {selectedCars[1].rating}/5</td>
              </tr>
              <tr>
                <td className="spec-name">Safety Features</td>
                <td>{selectedCars[0].safetyFeatures.join(', ')}</td>
                <td>{selectedCars[1].safetyFeatures.join(', ')}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
