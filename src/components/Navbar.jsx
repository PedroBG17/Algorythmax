import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollToPlugin)

const NAV_LINKS = [
  { href: '#about', label: 'Nosotros' },
  { href: '#services', label: 'Servicios' },
  { href: '#tech', label: 'Tecnologías' },
  { href: '#process', label: 'Proceso' },
  { href: '#stats', label: 'Impacto' },
  { href: '#contact', label: 'Contacto' },
]

export default function Navbar() {
  const navRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (navRef.current) {
        navRef.current.classList.toggle('scrolled', window.scrollY > 50)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      gsap.to(window, {
        scrollTo: { y: target, offsetY: 80 },
        duration: 1.2,
        ease: 'power3.inOut'
      })
    }
  }

  return (
    <>
      <nav id="main-nav" ref={navRef}>
        <div className="nav-inner">
          <a href="#hero" className="nav-logo" onClick={(e) => scrollTo(e, '#hero')}>
            <span className="logo-bracket">{'{'}</span>
            <span className="logo-name">AlgorythmaX</span>
            <span className="logo-bracket">{'}'}</span>
          </a>

          <div className="nav-links">
            {NAV_LINKS.map((link, i) => (
              <a
                key={i}
                href={link.href}
                className="nav-link"
                onClick={(e) => scrollTo(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </div>

          <button className="nav-cta" onClick={(e) => scrollTo(e, '#contact')}>
            <span>Iniciar Proyecto</span>
          </button>

          <button
            className={`nav-hamburger ${menuOpen ? 'active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-links">
          {NAV_LINKS.map((link, i) => (
            <a
              key={i}
              href={link.href}
              className="mobile-link"
              onClick={(e) => scrollTo(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
