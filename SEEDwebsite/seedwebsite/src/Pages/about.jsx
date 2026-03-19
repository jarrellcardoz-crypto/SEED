import { useState } from 'react'
import logo from '../assets/images/logo.png'
import landing from '../assets/images/landingpage.JPG'
import '../CSS files/App.css'
import React from 'react';
import { useTypewriter, Cursor } from 'react-simple-typewriter'
import Nav from '../Components/nav.jsx';
import AboutUs from '../Components/AboutHero.tsx';
import Content from '../Components/aboutcontent.jsx';
import Footer from '../Components/footer.jsx';
import pfp from '../assets/images/pfp.jpeg'
import img1 from '../assets/images/image1.jpeg'
import img2 from '../assets/images/image2.jpeg'

function About() {
  return (
    <div>   
      <Nav />
      <div className="h-40 w-screen">
        <AboutUs />
        <Content />
        <Footer />
      </div>
    </div>
  )
}

export default About
