import { useState } from 'react'
import React from 'react';
import '../CSS files/App.css'
import {HashRouter, Routes, Route} from 'react-router-dom'
import Homepage from '../Pages/homepage'
import About from '../Pages/about'
import History from '../Pages/History'

function App() {

  return (
    
    <HashRouter>
      <Routes>
        <Route path="/" element={<Homepage/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/history" element={<History/>}/>
      </Routes>
    </HashRouter>
   
  )
}

export default App