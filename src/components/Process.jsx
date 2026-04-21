import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  { num: '01', title: 'Descubrimiento & Estrategia', desc: 'Análisis profundo de tu negocio, objetivos y mercado. Definimos la arquitectura, el stack tecnológico y el roadmap del producto.', duration: '1–2 semanas' },
  { num: '02', title: 'Diseño & Prototipado', desc: 'UI/UX de alto nivel, wireframes interactivos, Design System completo. Validamos cada pantalla antes de escribir una línea de código.', duration: '2–3 semanas' },
  { num: '03', title: 'Desarrollo Ágil', desc: 'Sprints de 2 semanas con demos en cada iteración. CI/CD automatizado, testing riguroso y code reviews constantes.', duration: '6–12 semanas' },
  { num: '04', title: 'Launch & Evolución', desc: 'Despliegue en producción, monitoreo activo, soporte post-launch y evolución continua. Tu producto mejora cada día.', duration: 'Ongoing' }
]

export default function Process() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.process-section .section-tag',
        { y: 30, opacity: 0 },
        { scrollTrigger: { trigger: '.process-section', start: 'top 80%' , toggleActions: 'play reverse play reverse' }, y: 0, opacity: 1, duration: 0.7 }
      )
      gsap.fromTo('.process-section .section-title',
        { y: 50, opacity: 0 },
        { scrollTrigger: { trigger: '.process-section', start: 'top 80%' , toggleActions: 'play reverse play reverse' }, y: 0, opacity: 1, duration: 0.9, delay: 0.1 }
      )

      const fillEl = document.getElementById('process-line-fill')
      if (fillEl) {
        gsap.fromTo(fillEl,
          { height: '0%' },
          {
            scrollTrigger: {
              trigger: '.process-timeline',
              start: 'top center',
              end: 'bottom center',
              scrub: 1.5
            },
            height: '100%', ease: 'none'
          }
        )
      }

      gsap.utils.toArray('.process-step').forEach((step) => {
        const node = step.querySelector('.step-node')
        const content = step.querySelector('.step-content')

        gsap.fromTo(node,
          { scale: 0 },
          { scrollTrigger: { trigger: step, start: 'top 78%' , toggleActions: 'play reverse play reverse' }, scale: 1, duration: 0.6, ease: 'back.out(2.5)' }
        )
        gsap.fromTo(content,
          { x: 80, opacity: 0 },
          { scrollTrigger: { trigger: step, start: 'top 78%' , toggleActions: 'play reverse play reverse' }, x: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }
        )
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="process" className="section process-section">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-tag">METODOLOGÍA</span>
          <h2 className="section-title">
            De la idea al deploy<br />
            <span className="gradient-text">en 4 fases.</span>
          </h2>
        </div>
        <div className="process-timeline">
          <div className="process-line-track">
            <div className="process-line-fill" id="process-line-fill"></div>
          </div>
          {STEPS.map((step, i) => (
            <div className="process-step" key={i}>
              <div className="step-node">
                <div className="step-pulse"></div>
                <span className="step-num">{step.num}</span>
              </div>
              <div className="step-content glass-card">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
                <div className="step-duration">{step.duration}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
