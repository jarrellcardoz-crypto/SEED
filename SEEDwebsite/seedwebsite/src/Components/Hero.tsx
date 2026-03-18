import '../CSS files/App.css'
import React from 'react';
import { Typewriter, Cursor } from 'react-simple-typewriter'
import '../CSS files/banner.css'
import { Link } from "react-router-dom"

const Banner = () => {
  return (
    <div className="banner-container">
      
      <div className="banner-content">
        <h1>
          Giving
          <br>
          </br>
          Ghana
          <br></br><span className="banner-accent"></span>{' '}
          <span style={{ color: '#91ff00', fontWeight: 'bold' }}>
            <Typewriter 
              words={['Sustainable Energy', 'Enterprise education', 'Business developments']} 
              loop={0} 
              cursor 
            />
          </span>
        </h1>
            <div>
              <br></br>   
          <button className=" glass relative px-6 py-3 font-semibold border-2 border-black overflow-hidden group rounded-full cursor-pointer ">
          <span className="absolute inset-0 bg-[#91ff00] translate-x [-100%] group-hover:translate-x-full rounded-full transition-transform duration-400">
          </span>
          <Link className=" button relative z-10 text-black group-hover:text-white transition-colors duration-400" to="/about">Join us</Link>
          </button> 
        


            </div>
    
      </div>
    </div>

    
  );
};

export default Banner;