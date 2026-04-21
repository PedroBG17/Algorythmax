import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FAQS = [
  {
    question: '¿Cuánto tiempo toma desarrollar un proyecto?',
    answer: 'El tiempo de desarrollo depende de la complejidad. Una Landing Page de alto impacto toma entre 2 a 3 semanas. Una aplicación web o móvil puede tomar de 6 a 12 semanas, mientras que sistemas empresariales (ERP/CRM) completos se estructuran en fases de 3 a 6 meses. Siempre establecemos hitos claros de entrega.'
  },
  {
    question: '¿Ofrecen soporte y mantenimiento tras el lanzamiento?',
    answer: 'Sí. Todos nuestros desarrollos incluyen una garantía de 90 días para corrección de cualquier incidencia sin costo. Posteriormente, ofrecemos planes de Technical Management continuo para asegurar monitoreo, actualizaciones de seguridad y evolución de funcionalidades.'
  },
  {
    question: '¿Qué tecnologías utilizan en sus desarrollos?',
    answer: 'Utilizamos el stack más avanzado del mercado. Para el frontend: React, Next.js y GSAP para animaciones. Para móvil: Flutter o React Native. Nuestro backend se soporta en Node.js, Python o Go, usando infraestructura Serverless en infraestructuras Cloud como AWS o Google Cloud.'
  },
  {
    question: '¿Necesito tener mi propio diseño?',
    answer: 'No es obligatorio. Contamos con una fase exclusiva de Arquitectura y Diseño UI/UX antes de tirar una sola línea de código. Empezamos validando prototipos interactivos de alta fidelidad, asegurando que visualices el producto final antes del desarrollo.'
  },
  {
    question: '¿Cómo funciona la propiedad sobre el código fuente?',
    answer: 'La transparencia es total. Una vez finiquitado el proyecto y liquidado el pago al 100%, la propiedad intelectual y el código fuente pasan a ser enteramente tuyos. Lo alojamos directamente en tus repositorios de GitHub/GitLab.'
  }
]

function FAQItem({ question, answer, i }) {
  const [isOpen, setIsOpen] = useState(false)
  const contentRef = useRef(null)
  const iconRef = useRef(null)
  const itemRef = useRef(null)

  useEffect(() => {
    // Scroll reveal animation for the whole item
    gsap.fromTo(itemRef.current,
      { y: 30, opacity: 0 },
      {
        scrollTrigger: { trigger: itemRef.current, start: 'top 90%' , toggleActions: 'play reverse play reverse' },
        y: 0, opacity: 1, duration: 0.6, delay: i * 0.1, ease: 'power2.out'
      }
    )
  }, [i])

  useEffect(() => {
    if (isOpen) {
      // Expand
      gsap.to(contentRef.current, { height: 'auto', opacity: 1, duration: 0.5, ease: 'power3.out' })
      gsap.to(iconRef.current, { rotation: 45, color: '#00e5ff', duration: 0.4, ease: 'back.out(2)' })
      gsap.to(itemRef.current, { borderColor: 'rgba(0, 229, 255, 0.3)', backgroundColor: 'rgba(0, 229, 255, 0.03)', duration: 0.3 })
    } else {
      // Collapse
      gsap.to(contentRef.current, { height: 0, opacity: 0, duration: 0.4, ease: 'power3.inOut' })
      gsap.to(iconRef.current, { rotation: 0, color: 'var(--text-tertiary)', duration: 0.4, ease: 'back.out(2)' })
      gsap.to(itemRef.current, { borderColor: 'rgba(255, 255, 255, 0.06)', backgroundColor: 'transparent', duration: 0.3 })
    }
  }, [isOpen])

  return (
    <div className="faq-item" ref={itemRef}>
      <button className="faq-header" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen}>
        <span className="faq-question">{question}</span>
        <div className="faq-icon" ref={iconRef}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </div>
      </button>
      <div className="faq-content-wrapper" ref={contentRef}>
        <div className="faq-answer">
          <p>{answer}</p>
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.faq-section .section-tag',
        { y: 30, opacity: 0 },
        { scrollTrigger: { trigger: '.faq-section', start: 'top 80%' , toggleActions: 'play reverse play reverse' }, y: 0, opacity: 1, duration: 0.7 }
      )
      gsap.fromTo('.faq-section .section-title',
        { y: 50, opacity: 0 },
        { scrollTrigger: { trigger: '.faq-section', start: 'top 80%' , toggleActions: 'play reverse play reverse' }, y: 0, opacity: 1, duration: 0.9, delay: 0.1 }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="faq" className="section faq-section">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-tag">PREGUNTAS FRECUENTES</span>
          <h2 className="section-title">
            Resolvemos tus<br />
            <span className="gradient-text">dudas principales.</span>
          </h2>
        </div>

        <div className="faq-list">
          {FAQS.map((faq, i) => (
            <FAQItem key={i} question={faq.question} answer={faq.answer} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
