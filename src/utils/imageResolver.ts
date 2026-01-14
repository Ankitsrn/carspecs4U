import type { Car } from '../types'

// In-memory cache to avoid repeated lookups during session
const memoryCache = new Map<string, string>()

function cacheKey(car: Car) {
  const brand = (car.brand || car.name || car.model || '').toLowerCase()
  const model = (car.model || '').toLowerCase()
  return `car-img:${brand}|${model}`
}

async function queryWikimediaImage(titleQuery: string): Promise<string | null> {
  try {
    // Step 1: search for a relevant page
    const sUrl = `https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&list=search&srsearch=${encodeURIComponent(titleQuery)}&srlimit=1`
    const sRes = await fetch(sUrl)
    if (!sRes.ok) return null
    const sJson = await sRes.json()
    const first = sJson?.query?.search?.[0]
    if (!first) return null

    const title = first.title
    // Step 2: request the pageimage/original for that page
    const pUrl = `https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=pageimages&piprop=original&titles=${encodeURIComponent(title)}`
    const pRes = await fetch(pUrl)
    if (!pRes.ok) return null
    const pJson = await pRes.json()
    const pages = pJson?.query?.pages || {}
    const page = Object.values(pages)[0] as any
    const img = page?.original?.source
    if (img && typeof img === 'string') return img
    return null
  } catch (err) {
    console.warn('Wikimedia image lookup failed', err)
    return null
  }
}

// Use Wikimedia then fall back to Unsplash Source. Cache results in memory and localStorage.
export async function resolveCarImage(car: Car, size = '600x400'): Promise<string> {
  const key = cacheKey(car)
  const lsKey = `__car_img_cache__:${key}`

  if (memoryCache.has(key)) return memoryCache.get(key) as string

  try {
    const fromLS = localStorage.getItem(lsKey)
    if (fromLS) {
      memoryCache.set(key, fromLS)
      return fromLS
    }
  } catch {
    // ignore localStorage errors in some environments
  }

  if (car.image && car.image.trim().length > 0) {
    memoryCache.set(key, car.image)
    try { localStorage.setItem(lsKey, car.image) } catch {}
    return car.image
  }

  const brandModel = `${car.brand || car.name || car.model || 'car'} ${car.model || ''}`.trim()

  // Try Wikimedia for a relevant image
  const wikimedia = await queryWikimediaImage(brandModel)
  if (wikimedia) {
    memoryCache.set(key, wikimedia)
    try { localStorage.setItem(lsKey, wikimedia) } catch {}
    return wikimedia
  }

  // Fallback to Unsplash Source (no API key). Use the size to request a deterministic image URL.
  const q = encodeURIComponent(brandModel + ' car')
  const unsplash = `https://source.unsplash.com/${size}/?${q}`
  memoryCache.set(key, unsplash)
  try { localStorage.setItem(lsKey, unsplash) } catch {}
  return unsplash
}

export default { resolveCarImage }
