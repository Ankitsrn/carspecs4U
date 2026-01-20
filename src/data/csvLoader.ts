import type { Car } from '../types'

function parseCSV(text: string) {
  const rows: string[][] = []
  let cur: string[] = ['']
  let i = 0
  let inQuotes = false
  while (i < text.length) {
    const ch = text[i]
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          // escaped quote
          cur[cur.length - 1] += '"'
          i += 2
          continue
        } else {
          inQuotes = false
          i++
          continue
        }
      } else {
        cur[cur.length - 1] += ch
        i++
        continue
      }
    } else {
      if (ch === '"') {
        inQuotes = true
        i++
        continue
      }
      if (ch === ',') {
        cur.push('')
        i++
        continue
      }
      if (ch === '\r') {
        i++
        continue
      }
      if (ch === '\n') {
        rows.push(cur)
        cur = ['']
        i++
        continue
      }
      cur[cur.length - 1] += ch
      i++
    }
  }
  // push last
  if (cur.length > 0 && !(cur.length === 1 && cur[0] === '')) rows.push(cur)
  return rows
}

function safeNumberFromPrice(priceStr?: string) {
  if (!priceStr) return NaN
  // remove non-digits
  const m = priceStr.replace(/[^0-9]/g, '')
  if (!m) return NaN
  return Number(m)
}

function detectTransmission(row: Record<string, string>) {
  const checkFields = ['Variant', 'Other_Specs', 'Other_specs', 'Type']
  for (const f of checkFields) {
    const val = row[f] || ''
    if (!val) continue
    const lower = val.toLowerCase()
    if (lower.includes('amt') || lower.includes('automatic')) return 'Automatic'
    if (lower.includes('cvt') || lower.includes('cvt')) return 'CVT'
  }
  // fallback: look at 'Gears' or 'Variant' containing 'A' maybe
  return 'Manual'
}

let cached: Car[] | null = null

export async function loadCarsFromCSVs(): Promise<Car[]> {
  if (cached) return cached

  const files = ['/cars_ds_final.csv', '/cars_ds_final_2021.csv']
  const allRows: Record<string, string>[] = []

  for (const file of files) {
    try {
      const res = await fetch(file)
      if (!res.ok) continue
      const txt = await res.text()
      const rows = parseCSV(txt)
      if (rows.length < 2) continue
      const header = rows[0].map(h => h.replace(/\s+/g, '_'))
      for (let r = 1; r < rows.length; r++) {
        const row = rows[r]
        if (row.length === 0) continue
        const obj: Record<string, string> = {}
        for (let c = 0; c < header.length; c++) {
          obj[header[c]] = row[c] ?? ''
        }
        allRows.push(obj)
      }
    } catch (e) {
      // ignore
      // console.error('csv load error', file, e)
    }
  }

  const cars: Car[] = allRows.map((row, idx) => {
    const make = row['Make'] || ''
    const model = row['Model'] || ''
    const variant = row['Variant'] || ''
    const name = [make, model, variant].filter(Boolean).join(' ')
    const priceRaw = row['Ex-Showroom_Price'] || row['Ex-Showroom Price'] || ''
    const price = safeNumberFromPrice(priceRaw) // in rupees without formatting
    const fuel = row['Fuel_Type'] || row['Fuel Type'] || ''
    const body = row['Body_Type'] || row['Body Type'] || ''
    const displacement = row['Displacement'] || ''
    const power = row['Power'] || row['Power'] || ''
    const torque = row['Torque'] || row['Torque'] || ''
    const mileageStr = row['ARAI_Certified_Mileage'] || row['ARAI_Certified_Mileage_for_CNG'] || row['City_Mileage'] || ''
    const mileage = Number((mileageStr || '').replace(/[^0-9\.]/g, '')) || 0
    const transmission = detectTransmission(row)
    const id = idx
    const priceRange: [number, number] = Number.isFinite(price) ? [price, price] : [0, 0]
    const car: Car = {
      id,
      name,
      brand: make,
      model,
      year: 0,
      priceRange,
      mileage,
      engine: displacement,
      power,
      torque,
      fuelType: fuel,
      transmission,
      bodyType: body,
      image: row['Image'] || '/placeholder-car.png',
      rating: 4,
      reviews: 0,
      safetyFeatures: [],
    }
    return car
  }).filter(c => c.name)

  cached = cars
  return cars
}
