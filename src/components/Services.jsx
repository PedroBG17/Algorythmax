import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    num: '01',
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>,
    title: 'Sistemas Empresariales',
    desc: 'ERPs, CRMs y plataformas internas a medida. Automatización de procesos con inteligencia artificial integrada y dashboards en tiempo real.',
    tags: ['ERP', 'CRM', 'BI', 'Automatización']
  },
  {
    num: '02',
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>,
    title: 'Páginas Web de Alto Impacto',
    desc: 'Landing pages, portales corporativos y e-commerce con diseño futurista, animaciones cinematográficas y performance de élite.',
    tags: ['React', 'Next.js', 'GSAP', 'WebGL']
  },
  {
    num: '03',
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M12 18h.01" /></svg>,
    title: 'Apps Multiplataforma',
    desc: 'Aplicaciones nativas para iOS y Android desde una sola base de código. Experiencias fluidas, rendimiento nativo, despliegue simultáneo.',
    tags: ['Flutter', 'React Native', 'iOS', 'Android']
  },
  {
    num: '04',
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2a4 4 0 0 0-4 4v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4z" /><circle cx="12" cy="15" r="2" /></svg>,
    title: 'Ciberseguridad & DevSecOps',
    desc: 'Pentesting, auditorías de seguridad, implementación de pipelines CI/CD seguros y monitoreo 24/7 de tu infraestructura.',
    tags: ['Pentesting', 'SOC', 'CI/CD', 'Zero Trust']
  },
  {
    num: '05',
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" /><path d="M8 12l2 2 4-4" /></svg>,
    title: 'Inteligencia Artificial & ML',
    desc: 'Chatbots inteligentes, sistemas de recomendación, visión por computadora y modelos predictivos que convierten datos en decisiones.',
    tags: ['GPT', 'TensorFlow', 'NLP', 'Computer Vision']
  },
  {
    num: '06',
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 11H5a4 4 0 0 0-4 4v0a4 4 0 0 0 4 4h14a4 4 0 0 0 4-4v0a4 4 0 0 0-4-4z" /><path d="M12 11V5" /><circle cx="12" cy="4" r="1" /><circle cx="7" cy="15" r="1" /><circle cx="17" cy="15" r="1" /></svg>,
    title: 'Cloud & Infraestructura',
    desc: 'Migración a la nube, arquitectura serverless, Kubernetes, terraform. Infraestructura que escala automáticamente con tu crecimiento.',
    tags: ['AWS', 'Azure', 'GCP', 'Kubernetes']
  }
]

export default function Services() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section header with split reveal
      gsap.fromTo('.services-section .section-tag',
        { y: 30, opacity: 0, x: -20 },
        { scrollTrigger: { trigger: '.services-section', start: 'top 80%' , toggleActions: 'play reverse play reverse' }, y: 0, x: 0, opacity: 1, duration: 0.7 }
      )
      gsap.fromTo('.services-section .section-title',
        { y: 50, opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' },
        {
          scrollTrigger: { trigger: '.services-section', start: 'top 80%' , toggleActions: 'play reverse play reverse' },
          y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.2, delay: 0.1, ease: 'power4.out'
        }
      )

      // Service cards — staggered cinematic entrance
      gsap.utils.toArray('.service-card').forEach((card, i) => {
        const row = Math.floor(i / 2)
        const col = i % 2

        // Card slide from left/right alternating
        gsap.fromTo(card,
          {
            x: col === 0 ? -60 : 60,
            y: 40,
            opacity: 0,
            scale: 0.92
          },
          {
            scrollTrigger: { trigger: '.services-grid', start: 'top 80%' , toggleActions: 'play reverse play reverse' },
            x: 0, y: 0, opacity: 1, scale: 1,
            duration: 0.9,
            delay: row * 0.2 + col * 0.1,
            ease: 'power3.out'
          }
        )

        // Icon scale-up after card appears
        const icon = card.querySelector('.service-icon-wrap')
        if (icon) {
          gsap.fromTo(icon,
            { scale: 0, rotation: -45 },
            {
              scrollTrigger: { trigger: '.services-grid', start: 'top 80%' , toggleActions: 'play reverse play reverse' },
              scale: 1, rotation: 0,
              duration: 0.6, delay: row * 0.2 + col * 0.1 + 0.3,
              ease: 'back.out(2)'
            }
          )
        }

        // Number counter-style pop
        const num = card.querySelector('.service-number')
        if (num) {
          gsap.fromTo(num,
            { opacity: 0, x: -20 },
            {
              scrollTrigger: { trigger: '.services-grid', start: 'top 80%' , toggleActions: 'play reverse play reverse' },
              opacity: 0.6, x: 0,
              duration: 0.5, delay: row * 0.2 + col * 0.1 + 0.1,
              ease: 'power2.out'
            }
          )
        }

        // Tags line stagger
        const tags = card.querySelectorAll('.service-tags span')
        if (tags.length) {
          gsap.fromTo(tags,
            { y: 10, opacity: 0 },
            {
              scrollTrigger: { trigger: '.services-grid', start: 'top 80%' , toggleActions: 'play reverse play reverse' },
              y: 0, opacity: 1,
              duration: 0.4,
              stagger: 0.05,
              delay: row * 0.2 + col * 0.1 + 0.5,
              ease: 'power2.out'
            }
          )
        }

        // Hover — magnetic icon + glow
        card.addEventListener('mouseenter', () => {
          if (icon) gsap.to(icon, { scale: 1.15, rotation: 5, duration: 0.4, ease: 'power2.out' })
        })
        card.addEventListener('mouseleave', () => {
          if (icon) gsap.to(icon, { scale: 1, rotation: 0, duration: 0.4, ease: 'power2.out' })
        })
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="services" className="section services-section">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-tag">SERVICIOS</span>
          <h2 className="section-title">
            Soluciones que<br />
            <span className="gradient-text">transforman industrias.</span>
          </h2>
        </div>

        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <div className="service-card" key={i}>
              <div className="service-number">{s.num}</div>
              <div className="service-content">
                <div className="service-icon-wrap">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="service-tags">
                  {s.tags.map((tag, j) => <span key={j}>{tag}</span>)}
                </div>
              </div>
              <div className="service-line"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
