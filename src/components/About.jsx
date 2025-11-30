import React from 'react'
import { assets } from '../assets/assets.js'
import { motion } from "framer-motion";

const About = () => {
  return (
    <motion.div
    initial={{ opacity: 0, x: 200 }}  transition={{ duration: 1 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
     id="About" className="w-full overflow-hidden min-h-screen scroll-mt-20">
      <div className="container mx-auto flex flex-col items-center justify-center py-8 px-6 md:px-20 lg:px-32 min-h-screen">

        <h1 className="text-3xl font-bold text-center">
          About <span className="text-blue-500">Our Brand</span>
        </h1>

        <p className="mt-4 text-center max-w-xl text-gray-600">
          Passionate About Properties, Dedicated to Your Vision
        </p>

        {/* Brand image and stats: image on left, stats vertically centered on right (md+) */}
        <div className='w-full mt-8 flex flex-col md:flex-row items-center gap-8'>
          <div className='w-full md:w-1/2 flex justify-center md:justify-end'>
            <img src={assets.brand_img} alt='brand' className='w-3/4 md:w-4/5 lg:w-3/4 max-w-sm h-auto object-cover rounded md:mr-6' />
          </div>

          <div className='w-full md:w-1/2 flex flex-col justify-center items-center md:items-start text-gray-600 md:pl-4'>
            <div className='grid grid-cols-2 gap-6 md:gap-10 w-full'>
              <div className='text-center md:text-left'>
                <p className='text-4xl font-medium text-gray-800'>10+</p>
                <p>Years of Excellence</p>
              </div>

              <div className='text-center md:text-left'>
                <p className='text-4xl font-medium text-gray-800'>12+</p>
                <p>Projects Completed</p>
              </div>

              <div className='text-center md:text-left'>
                <p className='text-4xl font-medium text-gray-800'>20+</p>
                <p>Mn.sq.Ft. Delivered</p>
              </div>

              <div className='text-center md:text-left'>
                <p className='text-4xl font-medium text-gray-800'>25+</p>
                <p>Ongoing Projects</p>
              </div>
            </div>
            <p className='my-10 max-w-lg'>Built on trust and transparency, we guide clients through seamless real estate experiences, delivering homes and investments that truly fit their needs.We believe real estate is more than transactions — it’s about people, lifestyles, and future dreams. Our mission is to help you find a place you truly love.</p>
          <button className='bg-blue-600 text-white px-8 py-2 rounded'>
            Learn More
          </button>
          </div>
        </div>

      </div>
    </motion.div>
  )
}

export default About
