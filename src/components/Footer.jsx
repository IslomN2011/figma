import React from 'react'
import './Footer.css'

// react-icons
import { 
  FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaPinterest, FaYoutube,
  FaCcApplePay, FaCcVisa, FaCcMastercard, FaCcPaypal, FaCcDiscover
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-left">
          <div className="footer2">
            
          
          <p>Email: support@studybay.ws</p>
          <div className="footer-links">
            <p>Similar Websites</p>
            <p>Contacts</p>
            <p>Privacy and Cookie Policy</p>
          </div>
        
        <div className="footer-right">
          <div className="auth-buttons">
              <p>log in</p>
            <button className="signup-btn1">Sign Up</button>
          </div>
          </div>
          </div>
          <div className="social-icons">
            <FaFacebook className="icon" />
            <FaTwitter className="icon" />
            <FaLinkedin className="icon" />
            <FaInstagram className="icon" />
            <FaPinterest className="icon" />
            <FaYoutube className="icon" />
          </div>
        </div>
      </div>

      <div className="container payment-methods">
        <FaCcApplePay className="pay-icon" />
        <FaCcVisa className="pay-icon" />
        <FaCcMastercard className="pay-icon" />
        <FaCcPaypal className="pay-icon" />
        <FaCcDiscover className="pay-icon" />
        <span className="pay-icon-text">Google Pay</span>
      </div>

      <div className="footer-bottom">
        <p>© 2011–2021 StudyBay All Rights Reserved</p>
        <span className="dmca">DMCA PROTECTED</span>
      </div>
    </footer>
  )
}

export default Footer
