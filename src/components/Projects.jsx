import React, { useState } from 'react'
import { assets, projectsData } from '../assets/assets.js'
import { motion } from "framer-motion";

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerPage = 3 // show 3 projects at a time on lg screens
  
  const handlePrevious = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? projectsData.length - itemsPerPage : prev - 1
    )
  }

  const handleNext = () => {
    setCurrentIndex((prev) => 
      prev >= projectsData.length - itemsPerPage ? 0 : prev + 1
    )
  }

  // Get visible projects based on current index
  const visibleProjects = projectsData.slice(currentIndex, currentIndex + itemsPerPage)

  return (
    <motion.div 
    initial={{ opacity: 0, x: -200 }}  transition={{ duration: 1 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
    id="Projects" className="w-full min-h-screen scroll-mt-20 overflow-hidden">
      <div className="container mx-auto py-4 pt-20 px-4 md:px-6 lg:px-8 my-20 w-full max-w-full">
        
        <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
          Projects <span className="underline underline-offset-4 decoration-1 font-light">Completed</span>
        </h1>

        <p className="text-center text-gray-500 mb-12 max-w-[20rem] mx-auto">
          Showcasing our finest developments — built with quality, comfort, and innovation.
        </p>

        {/* Slider Buttons */}
        <div className="flex justify-center mb-8">
          <button
            className="p-3 bg-gray-200 rounded mr-8 hover:bg-gray-300 transition"
            aria-label="Previous projects"
            onClick={handlePrevious}
          >
            <img src={assets.left_arrow} alt="Previous" className="w-5 h-5" />
          </button>

          <button
            className="p-3 bg-gray-200 rounded hover:bg-gray-300 transition"
            aria-label="Next projects"
            onClick={handleNext}
          >
            <img src={assets.right_arrow} alt="Next" className="w-5 h-5" />
          </button>
        </div>

        {/* Projects Carousel/Grid - smooth transition */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-500 w-full">
          {visibleProjects.map((project, index) => (
            <div key={project.id ?? project.title ?? index} className="transform transition-transform duration-300 hover:scale-105 overflow-hidden rounded-lg shadow-lg flex flex-col">
              <div className="w-full h-56 md:h-64 lg:h-72 overflow-hidden bg-gray-100 flex items-center justify-center">
                <img
                  src={project.image}
                  alt={project.title ?? 'Project image'}
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="p-4 bg-white flex-1">
                <h2 className="text-lg font-semibold">{project.title}</h2>
                {project.price && <p className="text-gray-600 text-sm">{project.price}</p>}
                {project.location && <p className="text-gray-500 text-xs">{project.location}</p>}
              </div>
            </div>
          ))}
        </div>

        {/* Progress indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: Math.ceil(projectsData.length / itemsPerPage) }).map((_, i) => (
            <button
              key={i}
              className={`w-2 h-2 rounded-full transition-all ${
                i === Math.floor(currentIndex / 1) ? 'bg-blue-600 w-6' : 'bg-gray-300'
              }`}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </motion.div>
  )
}

export default Projects
