import React from 'react'
import './hero.css'
import profile_image from '../../assets/profile_image.jpg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import resume from '../../assets/manoj-resume.pdf'


const Hero = () => {
  return (
    <div>
      <div id='home' className="hero">
        <img src={profile_image} alt="profile_img" />
        <h1><span> I'm Manoj Kumar,</span> frontend developer based in INDIA.</h1>
        <p>I am a frontend developer from Sri Ganganagar (Rajasthan), India with 0+ years of experience</p>
        <div className="hero-action">
         <AnchorLink className="anchor-link" offset={50} href="#contact" > <div className="hero-connect">
            Connect with me
          </div> </AnchorLink>
          <a href={resume}> <div className="hero-resume">
           My Resume 
          </div></a>
        </div>
      </div>
    </div>
  )
}

export default Hero
