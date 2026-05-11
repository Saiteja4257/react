import React from 'react'
import {Link} from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='max-w-3xl w-full top-5  p-4 mb-5 mx-auto bg-amber-50 rounded-3xl flex flex-row  items-center gap-8 text-black' >
        <div className='flex flex-wrap justify-baseline' >
            <img className='w-50 h-30  rounded-3xl object-fit max-w-2xl' src='https://i.pinimg.com/564x/d2/c1/6d/d2c16d99034f9407fd708dfc3356c688.jpg' ></img>
        </div>
        <div className='w-full flex flex-wrap gap-20 justify-end' >
        <Link to={"/"}><span className='font-bold text-3xl text-right' >Home</span></Link>
        <Link to={"/about"}><span className='font-bold text-3xl text-right' >About</span></Link>
        <Link to={"/contact"}><span className='font-bold text-3xl' >Contact</span></Link>
        </div>
        
    </div>
  )
}

export default Navbar
