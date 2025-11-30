import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets.js'

const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false)


  useEffect(() => {
    if (showMobileMenu) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
}
return()=>{
  document.body.style.overflow = 'auto'
};
}, [showMobileMenu])
  return (
    <div className='absolute top-0 left-0 w-full z-10'>
      <div className='container mx-auto relative flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent'>

        <img src={assets.logo} alt='Company logo' />

        {/* Desktop centered links: hidden on small screens */}
        <ul className='hidden md:flex absolute left-1/2 -translate-x-1/2 gap-8'>
          <li><a href='#Header' className='text-white md:text-lg lg:text-xl hover:text-gray-300'>Home</a></li>
          <li><a href='#About' className='text-white md:text-lg lg:text-xl hover:text-gray-300'>About</a></li>
          <li><a href='#Projects' className='text-white md:text-lg lg:text-xl hover:text-gray-300'>Projects</a></li>
          <li><a href='#Testimonials' className='text-white md:text-lg lg:text-xl hover:text-gray-300'>Testimonials</a></li>
        </ul>

        {/* Sign Up (desktop) */}
        <button className='hidden md:block absolute right-6 top-4 bg-white text-black px-8 py-2 rounded-full'>
          Sign Up
        </button>

        {/* Mobile hamburger (visible on small screens) */}
        <button
          onClick={() => setShowMobileMenu(!showMobileMenu)}
          className='md:hidden p-1'
          aria-label={showMobileMenu ? 'Close menu' : 'Open menu'}
          aria-expanded={showMobileMenu}
        >
          <img src={assets.menu_icon} className='w-7' alt='menu' />
        </button>

        {/* Mobile full-screen menu: dark background with larger white text */}
        {showMobileMenu && (
          <div className='md:hidden fixed inset-0 z-50 bg-black/90 flex flex-col items-center pt-20'>
            <div className='absolute top-4 right-4'>
              <button onClick={() => setShowMobileMenu(false)} aria-label='Close mobile menu' className='p-2'>
                <img onClick={()=> setShowMobileMenu(false)} src={assets.cross_icon} className='w-6 filter invert' alt='close' />
              </button>
            </div>
            <ul className='flex flex-col gap-6 items-center font-semibold'>
              <li>
                <a  href='#Header' onClick={() => setShowMobileMenu(false)} className='text-white text-2xl'>Home</a>
              </li>
              <li>
                <a  href='#About' onClick={() => setShowMobileMenu(false)} className='text-white text-2xl'>About</a>
              </li>
              <li>
                <a  href='#Projects' onClick={() => setShowMobileMenu(false)} className='text-white text-2xl'>Projects</a>
              </li>
              <li>
                <a  href='#Testimonials' onClick={() => setShowMobileMenu(false)} className='text-white text-2xl'>Testimonials</a>
              </li>
            </ul>
          </div>
        )}

      </div>
    </div>
  )
}

export default Navbar
