import { useEffect, useRef } from 'react'
import useInView from '../hooks/useInView'

const steps = [
  { t: 'Discover', d: 'Audit, data capture, baseline metrics, market mapping.' },
  { t: 'Strategy', d: 'Funnels, channels, creative systems, measurement stack.' },
  { t: 'Deploy', d: 'Launch with controlled aggression. QA, pacing, safeguards.' },
  { t: 'Optimize', d: 'Bid strategy, creative iteration, CRO, velocity scaling.' },
  { t: 'Scale', d: 'Expand proven plays across markets, budgets, and products.' }
]

export default function Process() {
  useInView('.timeline-item.reveal')
  const timelineRef = useRef(null)

  useEffect(() => {
    const node = timelineRef.current
    if (!node) return
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          node.classList.add('in-view')
          obs.disconnect()
        }
      })
    }, { threshold: 0.2 })
    obs.observe(node)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="process" className="section process alt-parallax">
      <div className="container" data-parallax="0.04">
        <h2 className="h2">Process</h2>
        <div className="timeline" ref={timelineRef}>
          {steps.map((s, i) => (
            <div key={s.t} className="timeline-item reveal" style={{ transitionDelay: `${150 + i * 120}ms`, marginBottom: 18 }}>
              <h3 className="h3" style={{ margin: 0, fontWeight: 700 }}>{s.t}</h3>
              <p className="lead" style={{ marginTop: 8 }}>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}