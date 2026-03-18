import { useState } from 'react'
import logo from '../assets/images/logo.png'
import landing from '../assets/images/landingpage.JPG'
import React from 'react';
import '../CSS files/Navbar.css'
import { Typewriter } from 'react-simple-typewriter'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header">
      <div className="header2">
        <div className="basis-64"><img src={logo} className="h-20" alt="SEED logo" /></div> 
        <div className="basis-64"><h1 className="logo">The Seed Project</h1></div>
      </div>
    
      <nav className={`navBar ${isOpen ? 'open' : ''}`}>
        <a href="/#/about">About</a>
        <a href="/#/history">History</a>
        <a href="/">Exchange Programme</a>
        <a href="/">Contact</a>
      </nav>

      <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>
    </header>
  )
}


export default Navbar

