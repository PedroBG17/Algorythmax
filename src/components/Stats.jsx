import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  {
    icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>,
    count: 150, suffix: '+', label: 'Proyectos Entregados', desc: 'Soluciones en producción generando valor'
  },
  {
    icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
    count: 50, suffix: '+', label: 'Clientes Satisfechos', desc: 'Empresas que confían en nosotros'
  },
  {
    icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>,
    count: 99.9, suffix: '%', label: 'Uptime Garantizado', desc: 'Infraestructura resiliente 24/7'
  },
  {
    icon: <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>,
    count: 3, suffix: 'x', label: 'Más Rápido', desc: 'Que los métodos tradicionales'
  }
]

export default function Stats() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.stats-section .section-tag',
        { y: 30, opacity: 0 },
        { scrollTrigger: { trigger: '.stats-section', start: 'top 80%' , toggleActions: 'play reverse play reverse' }, y: 0, opacity: 1, duration: 0.7 }
      )
      gsap.fromTo('.stats-section .section-title',
        { y: 50, opacity: 0 },
        { scrollTrigger: { trigger: '.stats-section', start: 'top 80%' , toggleActions: 'play reverse play reverse' }, y: 0, opacity: 1, duration: 0.9, delay: 0.1 }
      )

      gsap.utils.toArray('.stat-card').forEach((card, i) => {
        gsap.fromTo(card,
          { y: 50, opacity: 0, scale: 0.9 },
          {
            scrollTrigger: { trigger: '.stats-grid', start: 'top 85%' , toggleActions: 'play reverse play reverse' },
            y: 0, opacity: 1, scale: 1,
            duration: 0.7, delay: i * 0.12, ease: 'back.out(1.3)'
          }
        )
      })

      ScrollTrigger.create({
        trigger: '.stats-grid',
        start: 'top 85%',
        once: true,
        onEnter: () => {
          document.querySelectorAll('.stat-number').forEach(el => {
            const target = parseFloat(el.getAttribute('data-count') || 0)
            if (!target) return
            const isFloat = target % 1 !== 0
            const obj = { val: 0 }
            gsap.to(obj, {
              val: target,
              duration: 2.5,
              ease: 'power2.out',
              onUpdate: () => {
                el.textContent = isFloat ? obj.val.toFixed(1) : Math.floor(obj.val)
              }
            })
          })
        }
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="stats" className="section stats-section">
      <div className="stats-bg-grid"></div>
      <div className="section-inner">
        <div className="section-header">
          <span className="section-tag">IMPACTO</span>
          <h2 className="section-title">
            Números que hablan<br />
            <span className="gradient-text">más fuerte.</span>
          </h2>
        </div>
        <div className="stats-grid">
          {STATS.map((s, i) => (
            <div className="stat-card glass-card" key={i}>
              <div className="stat-icon-bg">{s.icon}</div>
              <div className="stat-number" data-count={s.count}>0</div>
              <div className="stat-suffix">{s.suffix}</div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-description">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
