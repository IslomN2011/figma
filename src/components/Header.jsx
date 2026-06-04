import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <span>Studybay</span>
        </div>
        
        <nav className="nav-menu">
          <ul>
            <li>Promo Codes</li>
            <li>Reviews</li>
            <li>About Us</li>
          </ul>
        </nav>
        
        <div className="auth-buttons">
            <p>log in</p>
          <button className="signup-btn">Sign Up</button>
          
        </div>
      </div>
    </header>
  )
}

export default Header