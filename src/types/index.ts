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
  // Extended specs
  engineCapacity?: string
  maxPower?: string
  maxTorque?: string
  acceleration?: string
  topSpeed?: string
  driveTrain?: string
  coolingSystem?: string
  fuelTankCapacity?: string
  auraiBafMileage?: string
  cityMileage?: string
  highwayMileage?: string
  length?: string
  width?: string
  height?: string
  wheelbase?: string
  trackFront?: string
  trackRear?: string
  groundClearance?: string
  bootSpace?: string
  seatingCapacity?: number
  doorsCount?: number
  weighCapacity?: string
  interiorColor?: string
  upholstery?: string
  headroom?: string
  legroom?: string
  shoulderRoom?: string
  acSystem?: string
  powerSteering?: string
  steeringType?: string
  steeringWheelAdjustable?: string
  infotainment?: string
  speakers?: string
  connectors?: string[]
  specialFeatures?: string[]
  frontBrakes?: string
  rearBrakes?: string
  brakingDistance?: string
  absPrecision?: string
  stealthAssist?: string
  crumpelZones?: string
  airbags?: string
  sideImpactProtection?: string
  rolloverProtection?: string
  childLocks?: string
  ncapRating?: string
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

