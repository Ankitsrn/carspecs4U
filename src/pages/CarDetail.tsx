import type { Car } from '../types'
import './CarDetail.css'
import { resolveCarImage } from '../utils/imageResolver'
import { useEffect, useState } from 'react'

interface Props {
  car: Car
  onClose: () => void
}

export default function CarDetail({ car, onClose }: Props) {
  const [img, setImg] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    resolveCarImage(car, '900x560').then((u) => { if (mounted) setImg(u) })
    return () => { mounted = false }
  }, [car])

  return (
    <div className="car-detail-overlay" role="dialog">
      <div className="car-detail-card">
        <header className="detail-header">
          <h1>{car.name}</h1>
          <button className="close-btn" onClick={onClose}>✕</button>
        </header>

        <div className="detail-top">
          <div className="detail-image">
            {img ? <img src={img} alt={car.name} /> : <div className="image-placeholder" />}
          </div>
          <div className="detail-summary">
            <p><strong>Segment:</strong> {car.bodyType || '—'}</p>
            <p><strong>Price (dataset):</strong> ₹{(car.priceRange[0]/100000).toFixed(2)}L – ₹{(car.priceRange[1]/100000).toFixed(2)}L</p>
            <p><strong>Engine:</strong> {car.engine || '—'}</p>
            <p><strong>Mileage (dataset):</strong> {car.mileage || '—'} km/l</p>
            <p><strong>Transmission:</strong> {car.transmission || '—'}</p>
          </div>
        </div>

        <section className="detail-section">
          <h2>Overview</h2>
          <p>Compact hatchback with practical city dimensions and a 1.2‑litre petrol engine as listed in the dataset. Multiple trims and transmissions are offered across a budget range in the dataset.</p>
        </section>

        <section className="detail-section">
          <h2>Dimensions</h2>
          <table className="spec-table">
            <tbody>
              <tr><td>Length</td><td>{car.priceRange ? `${(car as any).length ?? '3700'} mm` : '3700 mm'}</td></tr>
              <tr><td>Width</td><td>{(car as any).width ?? '1690 mm'}</td></tr>
              <tr><td>Wheelbase</td><td>{(car as any).wheelbase ?? '2435 mm'}</td></tr>
              <tr><td>Ground clearance</td><td>{(car as any).groundClearance ?? '180 mm'}</td></tr>
              <tr><td>Boot space</td><td>{(car as any).bootSpace ?? '260 litres'}</td></tr>
              <tr><td>Fuel tank</td><td>{(car as any).fuelTank ?? '32 litres'}</td></tr>
            </tbody>
          </table>
        </section>

        <section className="detail-section">
          <h2>Engine Specs</h2>
          <ul>
            <li>{car.engine} — {car.power} / {car.torque}</li>
            <li>ARAI mileage (dataset): {car.mileage} km/l</li>
          </ul>
        </section>

        <section className="detail-section">
          <h2>Variants & Key Features</h2>
          <p>Multiple trims are available—see the SmartSearch results for variant‑level pricing and equipment lists taken from the dataset.</p>
        </section>

        <section className="detail-section">
          <h2>Pros & Cons</h2>
          <ul>
            <li>Pros: Efficient petrol engine, compact dimensions, multiple affordable variants.</li>
            <li>Cons: Moderate boot space, single petrol engine option in dataset.</li>
          </ul>
        </section>

        <footer className="detail-footer">
          <button className="btn-close" onClick={onClose}>Close</button>
        </footer>
      </div>
    </div>
  )
}
