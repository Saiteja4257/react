 import './App.css'
import React from 'react'
import Card from './components/Card'
import { useState } from 'react'
import PasswordGenerator from './components/PasswordGenerator'
import CurrencyConversion from './components/CurrencyConversion'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Navbar from './components/Navbar'
function App() {
  // const [color, setColor] =useState('olive');


  // function handleColorChange(color) {
  //   setColor(color);
  // }

  return (

    //-----Card component-----

  //  <div className="bg-gray-900 min-h-screen text-white" >
  //     * Card title="The Beauty of Nature" subtitle="The Anti-Patterns" number={1} />
  //     <Card title="Class Warfare" subtitle="The Anti-Patterns" number={2} />
  //     <Card title="The Power of Nature" subtitle="The Anti-Patterns" number={3} /> 

  //  </div> 


    //-----Background color changer-----


  // <div className={`min-h-screen w-full duration-200`} style={{ backgroundColor: color }} id="container">
  //     <div className = "fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2" >

  //       <div className = "flex flex-wrap justify-center gap-3 shadow-lg px-3 py-2 rounded-3xl bg-gray-800" >

  //         <button className = "bg-red-500 text-white px-3 py-1 rounded-full" onClick={() => {handleColorChange('red')}} >
  //           Red
  //         </button>
  //         <button className = "bg-green-500 text-white px-3 py-1 rounded-full" onClick={() => {handleColorChange('green ')}} >
  //           Green
  //         </button>
  //         <button className = "bg-blue-500 text-white px-3 py-1 rounded-full" onClick={() => {handleColorChange('blue')}} >
  //           Blue  
  //         </button>

  //       </div>

  //     </div>
  // </div>

  //-----Password Generator-----


 // <div className = "bg-gray-900 min-h-screen text-white pt-5 flex flex-col items-center" >
    // {/* <PasswordGenerator /> */}

 // </div>


    //-----Currency Conversion-----
    
    // <div className = "w-full min-h-screen text-white flex flex-wrap items-center justify-center bg-cover bg-no-repeat" style={{ backgroundImage:'url(https://images.pexels.com/photos/7680556/pexels-photo-7680556.jpeg)' }}>
    //   <CurrencyConversion />  
    // </div>


    <div className="bg-gray-900 min-h-screen text-white flex flex-col justify-center items-center p-4" >
      {/* <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Card/>
        <PasswordGenerator/>
        <CurrencyConversion/>
      </Router> */}
    </div>
  )
}

export default App
