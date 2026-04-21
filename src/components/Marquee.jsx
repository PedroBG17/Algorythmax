export default function Marquee() {
  const items = [
    'REACT', 'NEXT.JS', 'NODE.JS', 'PYTHON', 'FLUTTER', 'TYPESCRIPT',
    'AWS', 'DOCKER', 'KUBERNETES', 'TENSORFLOW', 'GSAP', 'THREE.JS',
    'POSTGRESQL', 'MONGODB', 'GRAPHQL', 'REDIS'
  ]

  // Duplicate for seamless loop
  const doubled = [...items, ...items]

  return (
    <section className="marquee-section">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span className="marquee-item" key={i}>
            <span className="dot"></span>
            {item}
          </span>
        ))}
      </div>
    </section>
  )
}
