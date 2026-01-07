import useInView from '../hooks/useInView'

const tools = ['Google Ads', 'Meta Ads', 'Google Analytics', 'Search Console', 'Tag Manager', 'YouTube Ads', 'LinkedIn Ads', 'TikTok Ads']

export default function Tools() {
  useInView('.chip.reveal')

  return (
    <section id="tools" className="section">
      <div className="container">
        <h2 className="h2">Tools & Platforms</h2>
        <div className="tools-grid">
          {tools.map((t, i) => (
            <div key={t} className="chip reveal" style={{ transitionDelay: `${120 + i * 80}ms` }}>{t}</div>
          ))}
        </div>
      </div>
    </section>
  )
}

