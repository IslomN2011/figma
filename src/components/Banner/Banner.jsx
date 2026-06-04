import React from 'react'
import './Banner.css'
import banner from "../../assets/banner.png"

const Banner = () => {
  return (
    <div className='bannercontainer'>
      <div className="banner">
        <h1>Confusing homework?</h1>
        <p>Get expert help with any course or subject</p>
        <button>Get Help</button>
      </div>
    </div>
  )
}

export default Banner