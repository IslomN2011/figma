import React from 'react'
import './About.css'
import about from '../../assets/aboout1.png'

const About = () => {
  return (
    <div className='about'>
      <h1>About Us</h1>
      <img src={about} alt="About" />
      <div className="text">
        <p style={{padding:"20px 0"}}>I was seven years old when my then best friend went missing. This was a time before the internet was mainstream, before smartphones, and before the world became a global village. Back then, communities were much more close-knit, and the disappearance of a child sent shockwaves through my little town.</p>
      <p>I was the last person to have seen my friend, too. We were playing ball in the park in the afternoon. That was our time. We had to be home before dark and do our homework, and in November, you bet the evening crept up fast. It was my ball, and so I took it home.</p>
      </div>


      <div className="some">
        <h2>Some header</h2>
        <p>I remember speaking to the police. At that age, you aren't really aware of much. You do what's asked of you. I was no exception. I answered every question the man with the badge asked me, and, strangely, I don't think I was afraid at all. If anything, I was curious about when they would find my friend.</p>
      </div>
    </div>
  )
}

export default About
