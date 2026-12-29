import { useRef } from 'react'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'
import HowItWorks from '../components/HowItWorks'
import PropertyTypes from '../components/PropertyTypes'
import ForBrokers from '../components/ForBrokers'
import Download from '../components/Download'
import FAQ from '../components/FAQ'
import Footer from '../components/Footer'
import BackToTop from '../components/BackToTop'

export default function Home() {
  const rootRef = useRef(null)
  useScrollReveal(rootRef, [])
  usePageTitle()

  return (
    <div ref={rootRef}>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <PropertyTypes />
        <ForBrokers />
        <Download />
        <FAQ />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
