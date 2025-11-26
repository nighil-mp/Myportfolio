import React from 'react'
import Navbar from '../Navbar'
import Landing from '../components/Landing'
import About from '../components/About'
import Skills from '../components/Skills'
import Project from '../components/Project'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

function Home() {
  return (
    <div>
      <Landing/>
      <About/>
      <Skills/>
      <Project/>
      <Contact/>
     
    </div>
  )
}

export default Home
