import React from 'react'
import {assets} from './assets/assets'
const Navba = () => {
  return (
    <div className='absolute top-0 left-0 w-full z10'>
    <div>
        <img src={assets.logo} alt="" />
        <ul>
            <a href="#header" className='cursor-pointer hover:text-gray-400'>Home</a>
            <a href="#header" className='cursor-pointer hover:text-gray-400'>About</a>
            <a href="#header" className='cursor-pointer hover:text-gray-400'>Project</a>
            <a href="#header" className='cursor-pointer hover:text-gray-400'>Testimonials</a>
        </ul>
        <button className='hidden md:block bg-danger px-8 py-2'></button>
    </div>
    </div>
  )
}

export default Navba