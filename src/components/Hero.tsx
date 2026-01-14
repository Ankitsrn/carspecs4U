import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>Know Your Car Before You Buy</h1>
        <p>Make informed decisions with detailed car information, comparisons, and expert reviews</p>
        <button className="hero-cta">Explore Cars</button>
      </div>
    </section>
  )
}
