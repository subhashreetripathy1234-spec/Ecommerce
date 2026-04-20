import React from 'react'
import './Hero.css'
import hand_icon from '../../assets/hand.webp'
import arrow_icon from '../../assets/arrow.png'
import women from '../../assets/p8.webp'

const Hero = () => {
  return (
    <div className='hero'>
        <div className="hero-left">
            <h2>Best Deals ! Best Prices !</h2>
        <div className="hero-hand-icon">
            <p>new</p>
            <img src={hand_icon} alt="" height='60px' />
        </div>
        <p>Collections</p>
        <p>For Everyone</p>
         <div className="hero-latest-btn">
            <div>Latest Collection</div>
            <img src={arrow_icon} alt="" height='30px' />
        </div>
        </div>
        <div className="hero-right">
            <img src={women} alt="" height='500px' />
        </div>
    </div>
  )
}

export default Hero