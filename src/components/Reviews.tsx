import { reviewsData } from '../data/cars'
import './Reviews.css'

export default function Reviews() {
  return (
    <section className="reviews">
      <div className="section-container">
        <div className="section-header">
          <h2>📝 Expert Reviews & Opinions</h2>
          <p>Read detailed reviews from automotive experts</p>
        </div>

        <div className="reviews-grid">
          {reviewsData.map((review) => (
            <div key={review.id} className="review-card">
              <img src={review.image} alt={review.title} />
              <div className="review-content">
                <div className="review-rating">
                  {'⭐'.repeat(Math.floor(review.rating))} {review.rating}
                </div>
                <h3>{review.title}</h3>
                <p>{review.summary}</p>
                <p className="review-author">By {review.author}</p>
                <button className="btn-read">Read Full Review</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
