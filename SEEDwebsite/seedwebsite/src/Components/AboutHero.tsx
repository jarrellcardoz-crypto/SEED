
import { useState } from 'react'
import '../CSS files/App.css'
import React from 'react';
import { Typewriter, Cursor } from 'react-simple-typewriter'
import { Link } from "react-router-dom"
// @ts-ignore
import bg from '../assets/images/aboutlanding.jpeg'
import '../CSS files/aboutus.css'

const AboutUs = () => {
  return (
    <div className='h-52 w-full'>
    <div className="backgroundContainer">
        <div className="aboutcontent">
            <br></br>
            <br></br>
            <h1 className="flex justify-items-center ">Not About Us</h1>
        </div>
    </div>

    </div>
  );
};

export default AboutUs;