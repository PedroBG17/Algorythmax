import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CATEGORIES = [
  { title: 'Frontend', pills: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'GSAP', 'Three.js'] },
  { title: 'Backend', pills: ['Node.js', 'Python', 'Go', 'Rust', 'GraphQL', '.NET'] },
  { title: 'Mobile', pills: ['Flutter', 'React Native', 'Swift', 'Kotlin'] },
  { title: 'Cloud & DevOps', pills: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform'] },
  { title: 'Data & AI', pills: ['TensorFlow', 'PyTorch', 'PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch'] },
]

export default function TechStack() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.tech-section .section-tag',
        { y: 30, opacity: 0 },
        { scrollTrigger: { trigger: '.tech-section', start: 'top 80%' , toggleActions: 'play reverse play reverse' }, y: 0, opacity: 1, duration: 0.7 }
      )
      gsap.fromTo('.tech-section .section-title',
        { y: 50, opacity: 0 },
        { scrollTrigger: { trigger: '.tech-section', start: 'top 80%' , toggleActions: 'play reverse play reverse' }, y: 0, opacity: 1, duration: 0.9, delay: 0.1 }
      )

      gsap.fromTo('.tech-center-node',
        { scale: 0, opacity: 0, rotation: -180 },
        {
          scrollTrigger: { trigger: '.tech-orbit-container', start: 'top 80%' , toggleActions: 'play reverse play reverse' },
          scale: 1, opacity: 1, rotation: 0,
          duration: 1.2, ease: 'back.out(1.5)'
        }
      )

      gsap.utils.toArray('.tech-category').forEach((cat, i) => {
        gsap.fromTo(cat,
          { y: 50, opacity: 0 },
          {
            scrollTrigger: { trigger: '.tech-categories', start: 'top 85%' , toggleActions: 'play reverse play reverse' },
            y: 0, opacity: 1, duration: 0.7, delay: i * 0.1, ease: 'power3.out'
          }
        )

        // Pills inside each category
        const pills = cat.querySelectorAll('.tech-pill')
        gsap.fromTo(pills,
          { scale: 0.5, opacity: 0 },
          {
            scrollTrigger: { trigger: cat, start: 'top 90%' , toggleActions: 'play reverse play reverse' },
            scale: 1, opacity: 1, duration: 0.4,
            stagger: 0.05, ease: 'back.out(2)'
          }
        )
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="tech" className="section tech-section">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-tag">ARSENAL TECNOLÓGICO</span>
          <h2 className="section-title">
            Dominio total del<br />
            <span className="gradient-text">stack moderno.</span>
          </h2>
        </div>

        <div className="tech-orbit-container">
          <div className="tech-center-node">
            <span className="center-logo">{'{AX}'}</span>
          </div>

          <div className="tech-categories">
            {CATEGORIES.map((cat, i) => (
              <div className="tech-category" key={i}>
                <h4 className="cat-title">{cat.title}</h4>
                <div className="tech-pills">
                  {cat.pills.map((pill, j) => (
                    <span className="tech-pill" key={j}>{pill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
