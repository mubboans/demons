import useInView from '../hooks/useInView'

const quotes = [
  {
    q: 'Demons rebuilt our acquisition engine. We scaled hard while keeping CAC stable.',
    a: 'CMO, D2C Brand'
  },
  {
    q: 'Aggressive optimization. Clear reporting. Zero fluff. Revenue moved, fast.',
    a: 'Head of Growth, SaaS'
  }
]

export default function Testimonials() {
  useInView('.card.reveal')

  return (
    <section id="testimonials" className="section alt-bg">
      <div className="container">
        <h2 className="h2">Testimonials</h2>
        <div className="testimonials-grid">
          {quotes.map((q, i) => (
            <div key={q.a} className="card reveal" style={{ transitionDelay: `${150 + i * 120}ms` }}>
              <p className="lead" style={{ margin: 0 }}>&ldquo;{q.q}&rdquo;</p>
              <div style={{ marginTop: 12, color: '#bbb' }}>{q.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

