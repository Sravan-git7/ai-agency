import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { useLenis } from './hooks/useLenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Capabilities from './components/Capabilities'
import Process from './components/Process'
import Work from './components/Work'
import WhyUs from './components/WhyUs'
import CTA from './components/CTA'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useLenis()

  const progressRef = useRef()

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollTop / docHeight
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`
      }
    }
    window.addEventListener('scroll', updateProgress, { passive: true })
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  return (
    <>
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Scroll progress bar */}
      <div ref={progressRef} className="scroll-progress" />

      <Navbar />
      <main>
        <Hero />
        <Services />
        <Capabilities />
        <Process />
        <Work />
        <WhyUs />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
