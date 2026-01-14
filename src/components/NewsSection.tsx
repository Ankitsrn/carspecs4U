import { useEffect, useState } from 'react'
import { newsData } from '../data/cars'
import { fetchLatestNews } from '../api/newsApi'
import type { News } from '../types'
import './NewsSection.css'

export default function NewsSection() {
  const [items, setItems] = useState<News[]>(newsData)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let mounted = true
    const load = async () => {
      setLoading(true)
      const apiBase = import.meta.env.VITE_NEWS_API_BASE as string | undefined
      if (!apiBase) {
        setLoading(false)
        return
      }

      const res = await fetchLatestNews({ limit: 8 })
      if (!mounted) return
      if (res && res.length > 0) setItems(res)
      setLoading(false)
    }

    load()
    return () => { mounted = false }
  }, [])

  return (
    <section className="news">
      <div className="section-container">
        <div className="section-header">
          <h2>📰 Latest Car News & Updates</h2>
          <p>Stay updated with the latest automotive news and trends</p>
          <div className="header-actions">
            {import.meta.env.VITE_NEWS_API_BASE ? (
              <a className="btn-small" href={import.meta.env.VITE_NEWS_API_BASE} target="_blank" rel="noopener noreferrer">View All News</a>
            ) : (
              <a className="btn-small" href="https://news.google.com/search?q=cars" target="_blank" rel="noopener noreferrer">View All News</a>
            )}
          </div>
        </div>

        {loading ? (
          <p>Loading news...</p>
        ) : (
          <div className="news-grid">
            {items.map((news) => (
              <div key={news.id} className="news-card">
                <img src={news.image || 'https://via.placeholder.com/400x250?text=News'} alt={news.title} />
                <div className="news-content">
                  <span className="news-category">{news.category}</span>
                  <h3>{news.title}</h3>
                  <p>{news.excerpt}</p>
                  <span className="news-date">
                    {new Date(news.date).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                  {news.url ? (
                    <a className="btn-news" href={news.url} target="_blank" rel="noopener noreferrer">Read More</a>
                  ) : (
                    <button className="btn-news">Read More</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
