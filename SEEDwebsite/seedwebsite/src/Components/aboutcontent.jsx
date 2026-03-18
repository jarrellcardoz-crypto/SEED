import React from 'react'
import '../CSS files/App.css'
import pfp from '../assets/images/pfp.jpeg'
import img1 from '../assets/images/image1.jpeg'
import img2 from '../assets/images/image2.jpeg'
import img3 from '../assets/images/image3.jpeg'
import { Link } from "react-router-dom"

const Content = () => {
  return (
    <div className="content-wrapper">
      <div className="content-left">
        {/* Quote with gradient bar */}
        <div className="quote-section">
          <div className="gradient-bar"></div>
          <figure className="quote-figure">
            <svg className="quote-icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 11V8a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1Zm0 0v2a4 4 0 0 1-4 4H5m14-6V8a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1Zm0 0v2a4 4 0 0 1-4 4h-1"/></svg>
            <blockquote>
              <p className="quote-text">"Not only do we donate solar panels, we also educate the children on how to implement sustainable energy."</p>
            </blockquote>
            <figcaption className="quote-caption">
              <img className="caption-img" src={pfp} alt="profile picture"></img>
              <div className="caption-text">
                <cite className="author-name">Jarrell Cardoz</cite>
                <cite className="author-title">International Volunteer</cite>
              </div>
            </figcaption>
          </figure>
        </div>
        
        {/* Main image */}
        <div className="main-image-container">
          <img src={img1} alt="Group Photo" className="main-image"></img>
        </div>
      </div>

      <div className="content-right">
        <div className="images-row">
          <img src={img2} alt="Group Photo" className="side-image"></img>
          <img src={img3} alt="Group Photo" className="side-image"></img>
        </div>
        
        {/* Description Text */}
        <p className="story-description">
          The SEED project, officially registered in 2026 began back in the 1990s by Mr Thomas Donkor as a small intiative, inspired by the American 'NEED' project to provide sustainable energy education to children in Ghana. Over the years, the project has grown significantly, expanding its reach and impact across the country. Today, the SEED project is a leading organization in the field of sustainable energy education, with a strong focus on empowering young minds to create a greener future for Ghana and beyond.
        </p>

        {/* Statistics */}
        <div className="story-stats">
          <div className="stat-item">
            <div className="stat-number">10k+</div>
            <div className="stat-label">Donated items</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">5k+</div>
            <div className="stat-label">Lives changed</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">20+</div>
            <div className="stat-label">Years running</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">200+</div>
            <div className="stat-label">Volunteers sent overseas</div>
          </div>
        </div>

        {/* Button */}
        <Link className="story-btn-intro" to="/history">
          <span className="play-icon">▶</span>
          OUR HISTORY
        </Link>
      </div>
    </div>
  )
}

export default Content