import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>About CarKnowledge</h4>
          <p>Your trusted platform for car information, comparisons, and expert reviews. We help you make informed decisions about cars.</p>
        </div>

        <div className="footer-section">
          <h4>Information</h4>
          <ul>
            <li><a href="#new-cars">New Cars</a></li>
            <li><a href="#compare">Compare Cars</a></li>
            <li><a href="#reviews">Car Reviews</a></li>
            <li><a href="#news">Car News</a></li>
            <li><a href="#brands">Car Brands</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Resources</h4>
          <ul>
            <li><a href="#buying-guide">Buying Guide</a></li>
            <li><a href="#mileage-calculator">Mileage Calculator</a></li>
            <li><a href="#emi-calculator">EMI Calculator</a></li>
            <li><a href="#specifications">Car Specifications</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Support</h4>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact">Contact Us</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms of Service</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="#facebook" className="social-icon">f</a>
            <a href="#twitter" className="social-icon">𝕏</a>
            <a href="#instagram" className="social-icon">📷</a>
            <a href="#youtube" className="social-icon">▶</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Car-Nama. All rights reserved. | Made with ❤️ for car enthusiasts</p>
      </div>
    </footer>
  )
}

