import type { News } from '../types'

const BASE = import.meta.env.VITE_NEWS_API_BASE as string | undefined
const KEY = import.meta.env.VITE_NEWS_API_KEY as string | undefined
const ALT_KEY = import.meta.env.VITE_NEWS_API_KEY_2 as string | undefined

async function safeJson(res: Response) {
  const text = await res.text()
  try { return JSON.parse(text) } catch { return text }
}

function normalize(raw: any): News {
  return {
    id: Number(raw.id ?? raw._id ?? Math.floor(Math.random() * 1000000)),
    title: raw.title ?? raw.headline ?? raw.name ?? 'News',
    excerpt: raw.excerpt ?? raw.summary ?? raw.description ?? '',
    date: raw.date ?? raw.publishedAt ?? new Date().toISOString(),
    image: raw.image ?? raw.urlToImage ?? raw.thumbnail ?? '',
    url: raw.url ?? raw.link ?? raw.webUrl ?? raw.articleUrl ?? raw.sourceUrl ?? raw.urlToArticle ?? '',
    category: raw.category ?? raw.section ?? 'General'
  }
}

export async function fetchLatestNews(options?: { q?: string, limit?: number }): Promise<News[] | null> {
  // Prefer custom BASE if provided. Otherwise, fall back to NewsAPI.org's `everything` endpoint
  // searching for "cars" (or provided query). Use either KEY or ALT_KEY when available.
  const keyToUse = KEY || ALT_KEY || undefined

  const query = options?.q ?? 'cars'
  const limit = options?.limit ?? 10

  // If a custom base is configured, use it (with optional q/limit params)
  if (BASE) {
    try {
      const params = new URLSearchParams()
      if (query) params.set('q', query)
      if (limit) params.set('limit', String(limit))

      const url = `${BASE}${params.toString() ? '?' + params.toString() : ''}`
      const headers: Record<string,string> = { 'Accept': 'application/json' }
      if (keyToUse) {
        headers['Authorization'] = `Bearer ${keyToUse}`
        headers['x-api-key'] = keyToUse
      }

      const res = await fetch(url, { headers })
      if (!res.ok) {
        const body = await safeJson(res)
        console.warn('newsApi.fetchLatestNews non-ok', res.status, body)
        return null
      }

      const data = await safeJson(res)
      const arr = Array.isArray(data) ? data : (data?.articles ?? data?.results ?? data?.data ?? [])
      return (arr as any[]).slice(0, limit).map(normalize)
    } catch (err) {
      console.error('newsApi.fetchLatestNews error', err)
      return null
    }
  }

  // No custom base — try NewsAPI.org fallback
  try {
    const nUrl = new URL('https://newsapi.org/v2/everything')
    nUrl.searchParams.set('q', query)
    nUrl.searchParams.set('sortBy', 'publishedAt')
    nUrl.searchParams.set('pageSize', String(limit))

    // NewsAPI supports apiKey as query param or X-Api-Key header
    const headers: Record<string,string> = { 'Accept': 'application/json' }
    if (keyToUse) {
      headers['X-Api-Key'] = keyToUse
    }

    const res = await fetch(nUrl.toString(), { headers })
    if (!res.ok) {
      const body = await safeJson(res)
      console.warn('newsApi.fetchLatestNews NewsAPI non-ok', res.status, body)
      return null
    }

    const data = await safeJson(res)
    const arr = Array.isArray(data) ? data : (data?.articles ?? data?.results ?? data?.data ?? [])
    return (arr as any[]).slice(0, limit).map(normalize)
  } catch (err) {
    console.error('newsApi.fetchLatestNews fallback error', err)
    return null
  }
}

export default { fetchLatestNews }
