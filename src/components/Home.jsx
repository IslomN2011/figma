import React from 'react'
import './home.css'
import qizImg from '../assets/qiz.png'
import group24Img from '../assets/Group 24.png'
import image2 from '../assets/youtube.png'
import { FaInstagram, FaFacebook } from "react-icons/fa";
import hamasi from '../assets/hamasi1.png'

const Home = () => {
  return (
    <div className="home">
      
     
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-image">
              <img src={qizImg} alt="Girl expert" className="hero-img" />
            </div>
            <div className="hero-text">
              <h1>Find Those Who Know</h1>
              <p>Cooperate with top experts around the globe to succeed in learning</p>
              <div className="subscribe-form">
                <input type="text" placeholder="Describe your..." />
                <button className="subscribe-btn">Order a Paper</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">✓</div>
              <h3>Plagiarism Free</h3>
              <p>We use anti-plagiarism software to ensure you get high-quality, original papers</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Money Back Guarantee</h3>
              <p>We offer a money-back guarantee if the orders, and the papers are not satisfactory</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Privacy and Security</h3>
              <p>We protect your personal information with secure encrypted details. Your privacy is safe with us.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <h2>What Do We Offer</h2>
          <div className="services-grid">
            <div className="service-card"><div className="service-icon">✏️</div><h3>Content Writing</h3></div>
            <div className="service-card"><div className="service-icon">👨‍🎓</div><h3>Tutoring</h3></div>
            <div className="service-card"><div className="service-icon">📖</div><h3>Proofreading</h3></div>
            <div className="service-card"><div className="service-icon">🔍</div><h3>Plagiarism Checker</h3></div>
          </div>
        </div>
      </section>

      {/* Project Section */}
      <section className="project-section">
        <div className="container">
          <div className="project-content">
            <div className="project-image">
              <img src={group24Img} alt="Create a project" className="project-img" />
            </div>
            <div className="project-steps">
              <div className="step">
                <span className="step-number">Step 1</span>
                <p>Tell us about your project to connect with top experts</p>
              </div>
              <div className="step">
                <span className="step-number">Step 2</span>
                <p>Compare offers from top experts, and pick the best one</p>
              </div>
              <div className="step">
                <span className="step-number">Step 3</span>
                <p>Set a deadline to get your project completed on time</p>
              </div>
              <button className="post-project-btn">Post a Project</button>
            </div>
          </div>
        </div>
      </section>
        <section className="reachout-section">
        <div className="container">
          <h2>Reach Out to the Expert Now</h2>
          <p>Is your deadline approaching? No problem, just give us brief project description. We can find the most relevant expert in 3 minutes.</p>
          <div className="reachout-form">
            <input type="text" placeholder="What's your project about" />
            <input type="text" placeholder="Deadline" />
            <button className="btn-yellow">Find an Expert</button>
          </div>
        </div>
      </section>
      
      <section className="extra-section">
        <div className="container">
          <h2>Your Study Assistant</h2>
          <img src={image2} alt="Experts group" className="extra-img" />
        </div>
      </section>

      {/* Bottom Section */}
      <section className="bottom-section">
        <div className="container">
          <h2>Studybay — High-Quality Essay Help</h2>
          <p>
            StudyBay.com - we are a professional team of essay writers that provides academic writing services. 
            In our essay writing service, you can order the service of writing, editing, or proofreading work. 
            We have a convenient calculator, a large selection of professional essay writers, great ratings, and a PhD degree. 
            We know the purpose for which you are contacting us, and we guarantee that you will not regret it.
          </p>
        </div>
      </section>
     <section className="faq-section">
  <div className="container">
    <h2>Frequently Asked Questions</h2>

    <div className="faq-item">
      <button className="faq-btn">
        How much time does it take for an Essay to be ready?
      </button>
      <button className="faq-answer">
        Once you fill in the order form, the paper is prepared promptly. 
        We always deliver before the set due date. The estimated completion 
        depends on your instructions, format, and guidelines. Please provide 
        all necessary details so our writers can deliver the right output.
      </button>
    </div>

    <div className="faq-item">
      <button className="faq-btn">
        How much time does it take for an Essay to be ready?
      </button>
    </div>

    <div className="faq-item">
      <button className="faq-btn">
        How much time does it take for an Essay to be ready?
      </button>
    </div>
  </div>
</section>


      {/* Social Banner Section */}
      <section className="social-banner">
        <div className="container">
          <h2>Join Us on Instagram and Facebook</h2>
          <p>
            Access giveaways, promo codes, and useful content by following us on social media.
          </p>
          <div className="social-icons">
            <FaInstagram className="icon" />
            <FaFacebook className="icon" />
          </div>
          <div className="social-image">
            <img src={hamasi} alt="Social posts" />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
