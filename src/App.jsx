import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Services from './components/Services'
import TechStack from './components/TechStack'
import Process from './components/Process'
import Stats from './components/Stats'
import FAQ from './components/FAQ'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ParticlesCanvas from './components/ParticlesCanvas'
import CursorGlow from './components/CursorGlow'
import WhatsAppBubble from './components/WhatsAppBubble'
import TermsModal from './components/TermsModal'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

export default function App() {
  const appRef = useRef(null)
  const [termsOpen, setTermsOpen] = useState(false)

  useEffect(() => {
    // Capa 3: Funciones Anti-Scraping y Seguridad pasiva
    const handleContextMenu = (e) => e.preventDefault()
    const handleKeyDown = (e) => {
      // Prevenir F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
      if (
        e.keyCode === 123 ||
        (e.ctrlKey && e.shiftKey && (e.keyCode === 73 || e.keyCode === 74)) ||
        (e.ctrlKey && e.keyCode === 85)
      ) {
        e.preventDefault()
      }
    }
    
    document.addEventListener('contextmenu', handleContextMenu)
    document.addEventListener('keydown', handleKeyDown)

    // Forzar el scroll hacia arriba cada vez que se carga la página
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual'
    }
    window.scrollTo(0, 0)
    
    const timer = setTimeout(() => ScrollTrigger.refresh(), 100)
    
    return () => {
      clearTimeout(timer)
      document.removeEventListener('contextmenu', handleContextMenu)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <div ref={appRef} id="app">
      <CursorGlow />
      <ParticlesCanvas />
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <TechStack />
        <Process />
        <Stats />
        <FAQ />
        <Testimonials />
        <Contact />
      </main>
      <Footer onOpenTerms={() => setTermsOpen(true)} />
      <WhatsAppBubble />
      <TermsModal isOpen={termsOpen} onClose={() => setTermsOpen(false)} />
    </div>
  )
}
