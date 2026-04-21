import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Loader() {
  const loaderRef = useRef(null)
  const barRef = useRef(null)
  const statusRef = useRef(null)

  useEffect(() => {
    const loader = loaderRef.current
    const bar = barRef.current
    const statusEl = statusRef.current
    if (!loader || !bar) return

    const tl = gsap.timeline()

    tl.to(bar, {
      width: '100%',
      duration: 2,
      ease: 'power2.inOut',
      onUpdate: function () {
        const prog = Math.round(this.progress() * 100)
        if (statusEl) {
          if (prog < 25) statusEl.textContent = 'Conectando al servidor...'
          else if (prog < 55) statusEl.textContent = 'Cargando módulos...'
          else if (prog < 85) statusEl.textContent = 'Renderizando interfaz...'
          else statusEl.textContent = 'Sistema inicializado ✓'
        }
      }
    })
    .to(['.loader-logo', '.loader-status'], {
      opacity: 0, y: -25, duration: 0.4, stagger: 0.08
    }, '+=0.2')
    .to(loader, {
      yPercent: -100, duration: 1, ease: 'power4.inOut'
    }, '+=0.1')
    .set(loader, { display: 'none' })
    .add(() => {
      // Signal hero to start
      window.__loaderDone = true
      window.dispatchEvent(new CustomEvent('loader-done'))
    })

    return () => tl.kill()
  }, [])

  return (
    <div className="loader" ref={loaderRef}>
      <div className="loader-content">
        <div className="loader-logo">
          <span className="loader-bracket">{'{'}</span>
          <span className="loader-text">AX</span>
          <span className="loader-bracket">{'}'}</span>
        </div>
        <div className="loader-bar-track">
          <div className="loader-bar-fill" ref={barRef}></div>
        </div>
        <p className="loader-status" ref={statusRef}>Inicializando sistema...</p>
      </div>
    </div>
  )
}
