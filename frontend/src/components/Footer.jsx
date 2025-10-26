import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
                <div className="footer-logo">
                  <span className="logo-icon">🌱</span>
                  <span className="logo-text">Food Share</span>
                </div>
            <p>Connecting donors with those in need. Together, we can eliminate food waste and hunger.</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/find-food">Find Food</Link></li>
              <li><Link to="/donate">Donate Food</Link></li>
              <li><Link to="/impact">Impact</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact</h4>
            <p>Email: support@foodshare.org</p>
            <p>Phone: +1 (555) 123-4567</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 Food Share Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
