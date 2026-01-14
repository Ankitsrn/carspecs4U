import type { Car } from '../types'

const BASE = import.meta.env.VITE_CARS_API_BASE as string | undefined
const KEY = import.meta.env.VITE_CARS_API_KEY as string | undefined

type Filters = {
  budget?: string
  fuelType?: string
  bodyType?: string
  transmission?: string
  q?: string
}

async function safeJson(res: Response) {
  const text = await res.text()
  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

function normalizeApiCar(raw: any): Car {
  const brand = raw.brand ?? raw.make ?? raw.manufacturer ?? ''
  const model = raw.model ?? raw.name ?? ''
  const name = (raw.name ?? `${brand} ${model}`.trim()) || 'Unknown'

  const priceLow = Number(raw.priceLow ?? raw.price_min ?? raw.exShowroom ?? raw.price ?? 0) || 0
  const priceHigh = Number(raw.priceHigh ?? raw.price_max ?? raw.price ?? priceLow) || priceLow

  const mileage = Number(raw.mileage ?? raw.araiMileage ?? raw.cityMileage ?? 0) || 0

  const car: Car = {
    id: Number(raw.id ?? raw._id) || Math.floor(Math.random() * 100000000),
    name,
    brand,
    model,
    year: Number(raw.year) || 0,
    priceRange: [priceLow, priceHigh],
    mileage,
    engine: String(raw.engine ?? raw.displacement ?? raw.cc ?? ''),
    power: String(raw.power ?? raw.ps ?? ''),
    torque: String(raw.torque ?? ''),
    fuelType: String(raw.fuelType ?? raw.fuel ?? raw.fuel_type ?? ''),
    transmission: String(raw.transmission ?? raw.trans ?? raw.gearbox ?? ''),
    bodyType: String(raw.bodyType ?? raw.body ?? raw.segment ?? ''),
    image: String(raw.image ?? raw.img ?? raw.photo ?? ''),
    rating: Number(raw.rating ?? raw.stars ?? 0) || 0,
    reviews: Number(raw.reviews ?? raw.reviewCount ?? 0) || 0,
    safetyFeatures: Array.isArray(raw.safetyFeatures) ? raw.safetyFeatures : (raw.safetyFeatures ? String(raw.safetyFeatures).split(',').map((s: string) => s.trim()) : []),
  }

  return car
}

export async function searchCars(filters: Filters = {}): Promise<Car[] | null> {
  if (!BASE) return null

  try {
    const url = BASE
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }
    if (KEY) {
      headers['x-api-key'] = KEY
      // also include Bearer style if some APIs expect it
      headers['Authorization'] = `Bearer ${KEY}`
    }

    const res = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify({ filters }),
    })

    if (!res.ok) {
      const body = await safeJson(res)
      console.warn('carsApi.searchCars non-OK response', res.status, body)
      return null
    }

    const data = await safeJson(res)

    // Expecting an array of car objects, but be defensive
    const arr = Array.isArray(data) ? data : data?.cars ?? data?.results ?? []

    return (arr as any[]).map(normalizeApiCar)
  } catch (err) {
    console.error('carsApi.searchCars error', err)
    return null
  }
}

export default { searchCars }
