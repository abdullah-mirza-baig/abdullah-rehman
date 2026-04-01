import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero.Jsx'
import Skills from './components/Skills'
import FeaturedProjects from './components/FeaturedProjects'
import FAQ from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import About from './components/About'

// import Hero from './components/Hero.Jsx'

const App = () => {
  return (
    <div className="space-y-28 md:space-y-36 overflow-x-hidden md:overflow-x-visible" >
      <Header/>
      <Hero/>
      <Skills/>
      <About/>
      <FeaturedProjects/>
      <FAQ/>
      <Contact/>
      <Footer/>
      </div>
  )
}

export default App