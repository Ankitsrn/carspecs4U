export interface Car {
  id: number
  name: string
  brand: string
  model: string
  year: number
  priceRange: [number, number]
  mileage: number
  engine: string
  power: string
  torque: string
  fuelType: string
  transmission: string
  bodyType: string
  image: string
  rating: number
  reviews: number
  safetyFeatures: string[]
  budget?: string
  status?: 'upcoming' | 'launched' | 'popular'
}

export interface Review {
  id: number
  title: string
  author: string
  rating: number
  summary: string
  image: string
}

export interface News {
  id: number
  title: string
  excerpt: string
  date: string
  image: string
  url?: string
  category: string
}

export interface Filters {
  budget: string
  fuelType: string
  bodyType: string
  transmission: string
}

