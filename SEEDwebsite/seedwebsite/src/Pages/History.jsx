import { useEffect, useState } from 'react'
import logo from '../assets/images/logo.png'
import landing from '../assets/images/landingpage.JPG'
import '../CSS files/App.css'
import React from 'react';
import { useTypewriter, Cursor } from 'react-simple-typewriter'
import Nav from '../Components/nav.jsx';
import AboutUs from '../Components/AboutHero.tsx';
import Content from '../Components/aboutcontent.jsx';
import pfp from '../assets/images/pfp.jpeg'
import img1 from '../assets/images/image1.jpeg'
import img2 from '../assets/images/image2.jpeg'


import AOS from 'aos';
import 'aos/dist/aos.css';

function History() {

    useEffect(() => {
        AOS.init({duration:1200})
    })
  return (
    <div className ="w-full min-h-screen grid place-items-center bg-neutral-950 gap-y-52 overflow-hidden p-28">
        <div className="w-80 h-96 border rounded-lg grid place-content-center" data-aos="fade-up">
            <span className = "text-white">
                box
            </span>
        </div>
    <div className="w-80 h-96 border rounded-lg grid place-content-center" data-aos="fade-up">
        <span className = "text-white">
            box
        </span>
        </div>
    <div className="w-80 h-96 border rounded-lg grid place-content-center" data-aos="fade-up">
        <span className = "text-white">
            box
        </span>
        </div>
    </div>
  )
}

export default History