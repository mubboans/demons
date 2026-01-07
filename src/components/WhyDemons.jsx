import useInView from '../hooks/useInView'

const blocks = [
  {
    title: 'Integrated Digital Transformation',
    body: 'We unify digital marketing, UX design, and technology. Strategy to execution in one aggressive framework built for measurable outcomes.'
  },
  {
    title: 'Operational Efficiency Meets Growth',
    body: 'We streamline marketing and sales processes, align teams, and weaponize data to accelerate decision-making.'
  },
  {
    title: 'Alignment With Business Objectives',
    body: 'Every campaign connects directly to revenue goals. No fluff. No vanity metrics. Precision. Impact. Scale.'
  }
]

export default function WhyDemons() {
  useInView('.reveal, .from-left, .from-right')

  return (
    <section id="why" className="section alt-bg">
      <div className="container">
        <h2 className="h2">Why Demons</h2>
        <div style={{ display: 'grid', gap: 18 }}>
          {blocks.map((b, i) => (
            <div key={b.title} className={(i % 2 === 0 ? 'from-left' : 'from-right')} style={{ transitionDelay: `${150 + i * 150}ms`, display: 'grid', gridTemplateColumns: '60px 1fr', gap: 16 }}>
              <div className="chip" aria-hidden="true" style={{ padding: 14 }}>⚡</div>
              <div>
                <h3 className="h3" style={{ margin: 0, fontWeight: 700 }}>{b.title}</h3>
                <p className="lead" style={{ marginTop: 10 }}>{b.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
