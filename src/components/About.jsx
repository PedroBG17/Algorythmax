import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CARDS = [
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: 'Arquitectura de Vanguardia',
    desc: 'Cada proyecto se diseña con arquitectura escalable, microservicios y patrones de diseño que garantizan rendimiento, mantenibilidad y crecimiento exponencial.'
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" /><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
      </svg>
    ),
    title: 'Innovación Constante',
    desc: 'Investigamos y adoptamos las últimas tecnologías: IA generativa, blockchain, edge computing y más. No seguimos tendencias, las creamos.'
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Seguridad Blindada',
    desc: 'Implementamos prácticas DevSecOps, cifrado end-to-end, autenticación multifactor y auditorías continuas. Tu infraestructura digital es inviolable.'
  }
]

export default function About() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-section .section-tag',
        { y: 30, opacity: 0 },
        { scrollTrigger: { trigger: '.about-section', start: 'top 80%' , toggleActions: 'play reverse play reverse' }, y: 0, opacity: 1, duration: 0.7 }
      )
      gsap.fromTo('.about-section .section-title',
        { y: 50, opacity: 0 },
        { scrollTrigger: { trigger: '.about-section', start: 'top 80%' , toggleActions: 'play reverse play reverse' }, y: 0, opacity: 1, duration: 0.9, delay: 0.1 }
      )

      gsap.utils.toArray('.about-card').forEach((card, i) => {
        gsap.fromTo(card,
          { y: 80, opacity: 0, scale: 0.92 },
          {
            scrollTrigger: { trigger: '.about-grid', start: 'top 85%' , toggleActions: 'play reverse play reverse' },
            y: 0, opacity: 1, scale: 1,
            duration: 0.9, delay: i * 0.15, ease: 'back.out(1.4)'
          }
        )
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="section about-section">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-tag">QUIÉNES SOMOS</span>
          <h2 className="section-title about-title">
            No solo escribimos código.<br />
            <span className="gradient-text">Diseñamos el mañana.</span>
          </h2>
        </div>

        <div className="about-grid">
          {CARDS.map((card, i) => (
            <div className="about-card glass-card" key={i}>
              <div className="about-card-glow"></div>
              <div className="about-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
