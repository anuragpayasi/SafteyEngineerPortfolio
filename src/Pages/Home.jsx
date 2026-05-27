import React from 'react'
import Hero from '../Components/Hero'
import Header from '../Components/Header'
import About from '../Components/About'
import Skills from '../Components/Skills'
import Experience from '../Components/Experience'
import CaseStudies from '../Components/CaseStudies'
import Certifications from '../Components/Certifications'
import SafetyKPI from '../Components/SafetyKPI'
import Feedback from '../Components/Feedback'
import Contact from '../Components/Contact'
import Footer from '../Components/Footer'



const Home = () => {
  return (

    <>
      <Header />
      <Hero />
      <About/>
      <Skills/>
      <Experience/>
      <CaseStudies/>
      <Certifications/>
      <SafetyKPI/>
      <Feedback/>
      <Contact/>
      <Footer/>
    </>
  )
}

export default Home