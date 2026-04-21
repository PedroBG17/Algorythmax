import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollToPlugin)

export default function Hero() {
  const hasAnimated = useRef(false)

  useEffect(() => {
    const runHeroAnim = () => {
      if (hasAnimated.current) return
      hasAnimated.current = true

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.fromTo('.hero-badge',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'back.out(1.7)' }
      )
      .fromTo('.title-line .title-word',
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.18 },
        '-=0.5'
      )
      .fromTo('.hero-description',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9 },
        '-=0.5'
      )
      .fromTo('.hero-actions > *',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'back.out(1.5)' },
        '-=0.4'
      )
      .fromTo('.hero-metrics .metric, .hero-metrics .metric-divider',
        { y: 20, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.08, duration: 0.6,
          onComplete: () => animateMetricCounters()
        },
        '-=0.3'
      )
      .fromTo('.hero-scroll-indicator',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.2'
      )

      // Floating shapes loop
      gsap.to('.hero-shape', {
        y: 'random(-30, 30)',
        x: 'random(-30, 30)',
        rotation: 'random(-20, 20)',
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: { each: 0.6, from: 'random' }
      })
    }

    // If loader already done, run immediately
    if (window.__loaderDone) {
      runHeroAnim()
    } else {
      window.addEventListener('loader-done', runHeroAnim)
    }

    return () => window.removeEventListener('loader-done', runHeroAnim)
  }, [])

  const animateMetricCounters = () => {
    document.querySelectorAll('.hero-metrics .metric-value').forEach(el => {
      const target = parseFloat(el.getAttribute('data-target') || 0)
      if (!target) return
      const obj = { val: 0 }
      gsap.to(obj, {
        val: target,
        duration: 2.5,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = target % 1 !== 0 ? obj.val.toFixed(1) : Math.floor(obj.val)
        }
      })
    })
  }

  const goTo = (e, target) => {
    e.preventDefault()
    gsap.to(window, { scrollTo: { y: target, offsetY: 80 }, duration: 1.2, ease: 'power3.inOut' })
  }

  return (
    <section id="hero" className="section hero-section">
      <div className="hero-grid-bg"></div>
      <div className="hero-radial-glow"></div>

      <div className="hero-content">
        <div className="hero-badge" style={{ opacity: 0 }}>
          <span className="badge-dot"></span>
          <span className="badge-text">INGENIERÍA DIGITAL DE PRÓXIMA GENERACIÓN</span>
        </div>

        <h1 className="hero-title">
          <span className="title-line">
            <span className="title-word" style={{ opacity: 0 }}>Construimos</span>
          </span>
          <span className="title-line">
            <span className="title-word gradient-text" style={{ opacity: 0 }}>el Futuro</span>
          </span>
          <span className="title-line">
            <span className="title-word" style={{ opacity: 0 }}>Digital</span>
          </span>
        </h1>

        <p className="hero-description" style={{ opacity: 0 }}>
          Transformamos ideas complejas en <strong>sistemas empresariales de alto rendimiento</strong>,
          aplicaciones multiplataforma y experiencias web que desafían los límites de lo posible.
        </p>

        <div className="hero-actions" style={{ opacity: 0 }}>
          <a href="#contact" className="btn-primary" onClick={(e) => goTo(e, '#contact')}>
            <span className="btn-text">Solicitar Consulta</span>
            <span className="btn-icon">→</span>
            <div className="btn-glow"></div>
          </a>
          <a href="#services" className="btn-secondary" onClick={(e) => goTo(e, '#services')}>
            <span className="btn-text">Explorar Servicios</span>
            <span className="btn-icon-circle">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17l9.2-9.2M17 17V7H7" />
              </svg>
            </span>
          </a>
        </div>

        <div className="hero-metrics" style={{ opacity: 0 }}>
          <div className="metric">
            <span className="metric-value" data-target="150">0</span><span className="metric-suffix">+</span>
            <span className="metric-label">Proyectos</span>
          </div>
          <div className="metric-divider"></div>
          <div className="metric">
            <span className="metric-value" data-target="99">0</span><span className="metric-suffix">%</span>
            <span className="metric-label">Uptime</span>
          </div>
          <div className="metric-divider"></div>
          <div className="metric">
            <span className="metric-value" data-target="50">0</span><span className="metric-suffix">+</span>
            <span className="metric-label">Clientes</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator" style={{ opacity: 0 }}>
        <div className="scroll-line"></div>
        <span className="scroll-text">SCROLL</span>
      </div>

      <div className="hero-shape shape-1"></div>
      <div className="hero-shape shape-2"></div>
      <div className="hero-shape shape-3"></div>
      <div className="hero-shape shape-4"></div>
    </section>
  )
}
