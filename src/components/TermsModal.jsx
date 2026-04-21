import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function TermsModal({ isOpen, onClose }) {
  const overlayRef = useRef(null)
  const modalRef = useRef(null)

  useEffect(() => {
    if (!overlayRef.current || !modalRef.current) return

    if (isOpen) {
      document.body.style.overflow = 'hidden'
      gsap.to(overlayRef.current, { opacity: 1, visibility: 'visible', duration: 0.3 })
      gsap.fromTo(modalRef.current,
        { y: 60, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.4)', delay: 0.1 }
      )
    } else {
      gsap.to(modalRef.current, { y: 40, opacity: 0, scale: 0.97, duration: 0.25, ease: 'power2.in' })
      gsap.to(overlayRef.current, {
        opacity: 0, duration: 0.3, delay: 0.1,
        onComplete: () => {
          if (overlayRef.current) overlayRef.current.style.visibility = 'hidden'
          document.body.style.overflow = ''
        }
      })
    }
  }, [isOpen])

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose()
  }

  return (
    <div
      className="terms-overlay"
      ref={overlayRef}
      onClick={handleOverlayClick}
      style={{ opacity: 0, visibility: 'hidden' }}
    >
      <div className="terms-modal glass-card" ref={modalRef}>
        <div className="terms-header">
          <h2 className="terms-title">
            <span className="gradient-text">Términos y Condiciones</span>
          </h2>
          <button className="terms-close" onClick={onClose} aria-label="Cerrar">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="terms-body">
          <p className="terms-updated">Última actualización: Abril 2026</p>

          <section className="terms-section">
            <h3>1. Aceptación de los Términos</h3>
            <p>Al acceder y utilizar el sitio web de AlgorythmaX (en adelante, "el Sitio"), usted acepta estar vinculado por estos Términos y Condiciones. Si no está de acuerdo con alguna parte de estos términos, no deberá utilizar nuestro Sitio ni contratar nuestros servicios.</p>
          </section>

          <section className="terms-section">
            <h3>2. Descripción de Servicios</h3>
            <p>AlgorythmaX ofrece servicios de ingeniería digital que incluyen, pero no se limitan a:</p>
            <ul>
              <li>Desarrollo de sistemas empresariales (ERP, CRM, plataformas a medida)</li>
              <li>Diseño y desarrollo de páginas web de alto impacto</li>
              <li>Desarrollo de aplicaciones multiplataforma (iOS y Android)</li>
              <li>Consultoría en ciberseguridad y DevSecOps</li>
              <li>Implementación de soluciones de inteligencia artificial y machine learning</li>
              <li>Servicios de cloud computing e infraestructura</li>
            </ul>
          </section>

          <section className="terms-section">
            <h3>3. Proceso de Contratación</h3>
            <p>La contratación de servicios se formaliza mediante un acuerdo escrito que detallará el alcance del proyecto, plazos de entrega, costos y condiciones de pago. Ningún trabajo se iniciará sin la firma de dicho acuerdo por ambas partes.</p>
          </section>

          <section className="terms-section">
            <h3>4. Propiedad Intelectual</h3>
            <p>Todo el código fuente, diseños, documentación y materiales desarrollados por AlgorythmaX serán transferidos al cliente una vez completado el pago total del proyecto, salvo acuerdo en contrario. AlgorythmaX se reserva el derecho de utilizar el proyecto como referencia en su portafolio, a menos que se establezca un acuerdo de confidencialidad.</p>
          </section>

          <section className="terms-section">
            <h3>5. Confidencialidad</h3>
            <p>AlgorythmaX se compromete a mantener la confidencialidad de toda la información proporcionada por el cliente durante el proceso de consulta y desarrollo. Esta obligación se extiende por un período de 5 años posterior a la finalización del proyecto.</p>
          </section>

          <section className="terms-section">
            <h3>6. Garantía y Soporte</h3>
            <p>Todos nuestros proyectos incluyen un período de garantía de 90 días posterior a la entrega, durante el cual se corregirán sin costo adicional cualquier defecto o error atribuible al desarrollo. El soporte post-launch y las nuevas funcionalidades se cotizarán por separado.</p>
          </section>

          <section className="terms-section">
            <h3>7. Pagos y Facturación</h3>
            <p>Los pagos se realizarán según el calendario acordado en el contrato de servicio. Generalmente se estructura de la siguiente manera:</p>
            <ul>
              <li>40% al inicio del proyecto (anticipo)</li>
              <li>30% al completar la fase de desarrollo</li>
              <li>30% a la entrega final del proyecto</li>
            </ul>
            <p>Los pagos atrasados generarán un interés moratorio del 2% mensual sobre el saldo pendiente.</p>
          </section>

          <section className="terms-section">
            <h3>8. Cancelación y Reembolsos</h3>
            <p>En caso de cancelación por parte del cliente, se aplicarán las siguientes condiciones:</p>
            <ul>
              <li>Antes del inicio del desarrollo: retención del 20% del anticipo por concepto de planificación</li>
              <li>Durante el desarrollo: pago proporcional al trabajo realizado hasta la fecha de cancelación</li>
              <li>No se realizarán reembolsos una vez entregado el proyecto final</li>
            </ul>
          </section>

          <section className="terms-section">
            <h3>9. Limitación de Responsabilidad</h3>
            <p>AlgorythmaX no será responsable por daños indirectos, incidentales o consecuentes que surjan del uso o la imposibilidad de uso de los servicios entregados. Nuestra responsabilidad máxima se limita al monto total pagado por el cliente por el proyecto en cuestión.</p>
          </section>

          <section className="terms-section">
            <h3>10. Protección de Datos</h3>
            <p>Cumplimos con la Ley N° 29733 — Ley de Protección de Datos Personales del Perú. Los datos recopilados a través del formulario de contacto serán utilizados únicamente para responder a sus consultas y no serán compartidos con terceros sin su consentimiento expreso.</p>
          </section>

          <section className="terms-section">
            <h3>11. Modificaciones</h3>
            <p>AlgorythmaX se reserva el derecho de modificar estos Términos y Condiciones en cualquier momento. Las modificaciones entrarán en vigor inmediatamente después de su publicación en el Sitio. El uso continuado del Sitio después de cualquier modificación constituye la aceptación de los nuevos términos.</p>
          </section>

          <section className="terms-section">
            <h3>12. Contacto</h3>
            <p>Para cualquier consulta relacionada con estos Términos y Condiciones, puede contactarnos a través de:</p>
            <ul>
              <li>Email: <a href="mailto:AlgorythmaXx@gmail.com">AlgorythmaXx@gmail.com</a></li>
              <li>WhatsApp: <a href="https://wa.me/51901450270" target="_blank" rel="noopener noreferrer">+51 901 450 270</a></li>
              <li>Ubicación: Talara, Piura, Perú</li>
            </ul>
          </section>

          <section className="terms-section">
            <h3>13. Legislación Aplicable</h3>
            <p>Estos Términos y Condiciones se regirán e interpretarán de acuerdo con las leyes de la República del Perú. Cualquier disputa será sometida a la jurisdicción de los tribunales de Piura, Perú.</p>
          </section>
        </div>

        <div className="terms-footer">
          <button className="btn-primary" onClick={onClose}>
            <span className="btn-text">Entendido</span>
            <div className="btn-glow"></div>
          </button>
        </div>
      </div>
    </div>
  )
}
