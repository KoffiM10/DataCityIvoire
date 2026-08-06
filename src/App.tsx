import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhyUs from './components/WhyUs'
import Expertises from './components/Expertises'
import Approach from './components/Approach'
import Stats from './components/Stats'
import Vision from './components/Vision'
import Methodology from './components/Methodology'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import ContactModal from './components/ContactModal'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)

  return (
    <>
      <AnimatePresence>
        {!loaded && <Loader onDone={() => setLoaded(true)} />}
      </AnimatePresence>

      {loaded && (
        <div className="min-h-screen" style={{ background: '#030B18', color: '#F0F6FF' }}>
          <Navbar onContact={() => setContactOpen(true)} />
          <main>
            <Hero onContact={() => setContactOpen(true)} />
            <WhyUs />
            <Expertises />
            <Approach />
            <Stats />
            <Vision />
            <Methodology />
            <FAQ />
            <CTA onContact={() => setContactOpen(true)} />
          </main>
          <Footer />
          <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
        </div>
      )}
    </>
  )
}
