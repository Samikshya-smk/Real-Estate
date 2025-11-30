import React from 'react'
import Navbar from './components/Navbar.jsx'
import Header from './components/Header.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Testimonials from './components/Testimonials.jsx'
import Contact from './components/Contact.jsx'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Footer from './components/Footer.jsx'

const App = () => {
  return (
    <>
      
      <Navbar />
      <Header />
      <About />
      <Projects />
      <Testimonials />
      <Contact/>
      <ToastContainer />
      <Footer/>
    </>
  )
}

export default App