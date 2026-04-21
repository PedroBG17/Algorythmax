import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import emailjs from '@emailjs/browser'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle, submitting, success, error

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-section .section-tag',
        { y: 30, opacity: 0 },
        { scrollTrigger: { trigger: '.contact-section', start: 'top 80%' , toggleActions: 'play reverse play reverse' }, y: 0, opacity: 1, duration: 0.7 }
      )
      gsap.fromTo('.contact-section .section-title',
        { y: 50, opacity: 0 },
        { scrollTrigger: { trigger: '.contact-section', start: 'top 80%' , toggleActions: 'play reverse play reverse' }, y: 0, opacity: 1, duration: 0.9, delay: 0.1 }
      )
      gsap.fromTo('.contact-description',
        { y: 30, opacity: 0 },
        { scrollTrigger: { trigger: '.contact-section', start: 'top 75%' , toggleActions: 'play reverse play reverse' }, y: 0, opacity: 1, duration: 0.8, delay: 0.2 }
      )

      gsap.utils.toArray('.contact-form .form-group, .contact-form .form-row').forEach((el, i) => {
        gsap.fromTo(el,
          { y: 30, opacity: 0 },
          {
            scrollTrigger: { trigger: '.contact-form', start: 'top 90%' , toggleActions: 'play reverse play reverse' },
            y: 0, opacity: 1, duration: 0.6, delay: i * 0.08, ease: 'power2.out'
          }
        )
      })

      gsap.fromTo('.form-submit',
        { y: 20, opacity: 0 },
        { scrollTrigger: { trigger: '.form-submit', start: 'top 95%' , toggleActions: 'play reverse play reverse' }, y: 0, opacity: 1, duration: 0.7, ease: 'back.out(1.5)' }
      )
    })
    return () => ctx.revert()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Capa 2: Anti-Spam Honeypot Bot Validation
    const honeypot = e.target.querySelector('input[name="honeypot"]').value
    if (honeypot) {
      console.warn("Spam detectado y bloqueado.")
      setStatus('success') // Fake success for bots
      return
    }

    if (status === 'submitting') return
    
    const btn = e.target.querySelector('.form-submit')
    
    // Animate button push
    gsap.to(btn, { scale: 0.95, duration: 0.1 })
    
    setStatus('submitting')

    // EmailJS credentials from .env
    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'demo_service_id'
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'demo_template_id'
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'demo_public_key'

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
        setStatus('success')
        formRef.current.reset()
        // Success animation
        gsap.fromTo('.form-success-msg', 
          { opacity: 0, y: 20, visibility: 'visible' }, 
          { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(2)' }
        )
      })
      .catch((error) => {
        console.error('EmailJS Error:', error)
        setStatus('error')
      })
      .finally(() => {
        gsap.to(btn, { scale: 1, duration: 0.3, ease: 'back.out(2)' })
      })
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="contact-glow-bg"></div>
      <div className="section-inner">
        <div className="contact-content">
          <div className="section-header">
            <span className="section-tag">CONVERSEMOS</span>
            <h2 className="section-title contact-title">
              ¿Listo para<br />
              <span className="gradient-text">despegar?</span>
            </h2>
            <p className="contact-description">
              Tu próximo proyecto no merece ser ordinario. Cuéntanos tu visión y juntos
              construiremos algo que el mundo no ha visto antes.
            </p>
          </div>

          <form className="contact-form" ref={formRef} onSubmit={handleSubmit}>
            {/* Capa 2: Honeypot Oculto (Anti-Bots) */}
            <input type="text" name="honeypot" style={{ display: 'none' }} tabIndex="-1" autoComplete="off" />
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">NOMBRE</label>
                <input type="text" id="contact-name" name="user_name" className="form-input" placeholder="Tu nombre completo" required />
                <div className="input-line"></div>
              </div>
              <div className="form-group">
                <label htmlFor="contact-email">EMAIL</label>
                <input type="email" id="contact-email" name="user_email" className="form-input" placeholder="tu@email.com" required />
                <div className="input-line"></div>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="contact-service">SERVICIO DE INTERÉS</label>
              <select id="contact-service" name="service" className="form-input" required defaultValue="">
                <option value="" disabled>Selecciona un servicio</option>
                <option value="Sistemas Empresariales">Sistemas Empresariales (ERP/CRM)</option>
                <option value="Página Web">Página Web de Alto Impacto</option>
                <option value="App Multiplataforma">App Multiplataforma</option>
                <option value="Ciberseguridad">Ciberseguridad & DevSecOps</option>
                <option value="Inteligencia Artificial">Inteligencia Artificial & ML</option>
                <option value="Cloud">Cloud & Infraestructura</option>
                <option value="Consulta General">Consulta General</option>
              </select>
              <div className="input-line"></div>
            </div>
            <div className="form-group">
              <label htmlFor="contact-message">TU VISIÓN</label>
              <textarea id="contact-message" name="message" className="form-input" rows="4" placeholder="Cuéntanos sobre tu proyecto..." required></textarea>
              <div className="input-line"></div>
            </div>
            
            <div className="form-success-msg" style={{ visibility: 'hidden', opacity: 0 }}>
              <div className="success-icon">✓</div>
              <div>
                <strong>¡Mensaje enviado con éxito!</strong>
                <p>Revisa tu bandeja de entrada, te hemos enviado un correo de confirmación.</p>
              </div>
            </div>

            {status === 'error' && (
              <div className="form-error-msg">
                Ocurrió un error al enviar el mensaje. Por favor, contáctanos por WhatsApp.
              </div>
            )}

            <button type="submit" className="btn-primary form-submit" disabled={status === 'submitting'}>
              <span className="btn-text">{status === 'submitting' ? 'Enviando...' : 'Enviar Mensaje'}</span>
              {!status.includes('submitting') && <span className="btn-icon">→</span>}
              <div className="btn-glow"></div>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
