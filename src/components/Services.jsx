import useInView from '../hooks/useInView'

const items = [
  {
    title: 'Performance Marketing & Google Ads',
    desc: 'Full-funnel campaigns engineered for scale. Bid strategy, audience precision, relentless optimization.'
  },
  {
    title: 'SEO Services',
    desc: 'Technical SEO, content velocity, and authority building. Rank, own, and defend positions.'
  },
  {
    title: 'Social Media Marketing',
    desc: 'Data-driven creative, paid social systems, and conversion-focused funnels across Meta, TikTok, and more.'
  },
  {
    title: 'Advanced Web Development',
    desc: 'High-performance web experiences built to convert: speed, UX, and measurement aligned to business goals.'
  }
]

export default function Services() {
  useInView('.card.reveal')

  return (
    <section id="services" className="section">
      <div className="container">
        <h2 className="h2">Services</h2>
        <div className="grid">
          {items.map((it, i) => (
            <div key={it.title} className="card reveal" style={{ transitionDelay: `${150 + i * 100}ms` }}>
              <h3 className="h3" style={{ margin: 0, fontWeight: 700 }}>{it.title}</h3>
              <p className="lead" style={{ marginTop: 12 }}>{it.desc}</p>
              <div style={{ marginTop: 16 }}>
                <a href="#contact" className="retro-link">Learn more</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

