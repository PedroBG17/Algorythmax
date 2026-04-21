import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const TESTIMONIALS = [
  {
    quote: '"AlgorythmaX transformó por completo nuestra operación. El sistema ERP que construyeron redujo nuestros tiempos de procesamiento en un 70%. Son magos del código."',
    initials: 'CG', name: 'Carlos Gutiérrez', role: 'CEO — LogiTech Solutions'
  },
  {
    quote: '"La app que desarrollaron supera a cualquier cosa que hayamos visto. Nuestros usuarios no paran de elogiar la experiencia. ROI del 300% en 6 meses."',
    initials: 'MR', name: 'María Rodríguez', role: 'CTO — FinanceFlow'
  },
  {
    quote: '"Cuando vimos nuestra nueva página web, nos quedamos sin palabras. Es como tener un sitio del futuro. Las animaciones y el diseño son otro nivel."',
    initials: 'LP', name: 'Luis Paredes', role: 'Fundador — NexaVentures'
  }
]

export default function Testimonials() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.fromTo('.testimonials-section .section-tag',
        { y: 30, opacity: 0 },
        { scrollTrigger: { trigger: '.testimonials-section', start: 'top 80%' , toggleActions: 'play reverse play reverse' }, y: 0, opacity: 1, duration: 0.7 }
      )
      gsap.fromTo('.testimonials-section .section-title',
        { y: 50, opacity: 0 },
        { scrollTrigger: { trigger: '.testimonials-section', start: 'top 80%' , toggleActions: 'play reverse play reverse' }, y: 0, opacity: 1, duration: 0.9, delay: 0.1 }
      )

      // Premium staggered card entrance with 3D flip + glow
      gsap.utils.toArray('.testimonial-card').forEach((card, i) => {
        // Main entrance — 3D perspective flip-in
        gsap.fromTo(card,
          {
            y: 80,
            opacity: 0,
            rotationY: -15,
            rotationX: 8,
            scale: 0.85,
            transformPerspective: 800,
            transformOrigin: 'center bottom'
          },
          {
            scrollTrigger: { trigger: '.testimonials-carousel', start: 'top 85%' , toggleActions: 'play reverse play reverse' },
            y: 0, opacity: 1, rotationY: 0, rotationX: 0, scale: 1,
            duration: 1, delay: i * 0.2,
            ease: 'power3.out'
          }
        )

        // Stagger stars shimmer after card appears
        const stars = card.querySelector('.testimonial-stars')
        if (stars) {
          gsap.fromTo(stars,
            { opacity: 0, scale: 0.5, rotation: -10 },
            {
              scrollTrigger: { trigger: '.testimonials-carousel', start: 'top 85%' , toggleActions: 'play reverse play reverse' },
              opacity: 1, scale: 1, rotation: 0,
              duration: 0.6, delay: i * 0.2 + 0.5,
              ease: 'elastic.out(1.2, 0.5)'
            }
          )
        }

        // Avatar pop with elastic spring
        const avatar = card.querySelector('.author-avatar')
        if (avatar) {
          gsap.fromTo(avatar,
            { scale: 0, rotation: -90 },
            {
              scrollTrigger: { trigger: '.testimonials-carousel', start: 'top 85%' , toggleActions: 'play reverse play reverse' },
              scale: 1, rotation: 0,
              duration: 0.8, delay: i * 0.2 + 0.6,
              ease: 'elastic.out(1, 0.4)'
            }
          )
        }

        // Author text slide-in
        const authorInfo = card.querySelector('.author-info')
        if (authorInfo) {
          gsap.fromTo(authorInfo,
            { x: -30, opacity: 0 },
            {
              scrollTrigger: { trigger: '.testimonials-carousel', start: 'top 85%' , toggleActions: 'play reverse play reverse' },
              x: 0, opacity: 1,
              duration: 0.7, delay: i * 0.2 + 0.7,
              ease: 'power3.out'
            }
          )
        }

        // Hover magnetic tilt effect
        card.addEventListener('mouseenter', () => {
          gsap.to(card, { scale: 1.03, boxShadow: '0 20px 60px rgba(0, 229, 255, 0.15)', duration: 0.4, ease: 'power2.out' })
        })
        card.addEventListener('mouseleave', () => {
          gsap.to(card, { scale: 1, boxShadow: '0 8px 32px rgba(0,0,0,0.4)', duration: 0.4, ease: 'power2.out' })
        })
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-tag">TESTIMONIOS</span>
          <h2 className="section-title">
            Lo que dicen<br />
            <span className="gradient-text">nuestros clientes.</span>
          </h2>
        </div>
        <div className="testimonials-carousel">
          {TESTIMONIALS.map((t, i) => (
            <div className="testimonial-card glass-card" key={i}>
              <div className="testimonial-stars">★★★★★</div>
              <blockquote>{t.quote}</blockquote>
              <div className="testimonial-author">
                <div className="author-avatar">{t.initials}</div>
                <div className="author-info">
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
