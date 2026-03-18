import { useState } from 'react'
import logo from '../assets/images/logo.png'
import landing from '../assets/images/landingpage.JPG'
import '../CSS files/App.css'
import React from 'react';
import { useTypewriter, Cursor } from 'react-simple-typewriter'
import Nav from '../Components/nav';
import Hero from '../Components/Hero';

function Homepage() {
  return (
    <div>   
      <Nav />
      <div>
      <Hero />
      </div>
    </div>
  )
}

export default Homepage
