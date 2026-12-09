interface Pillar { number: string; title: string; description: string }

interface WhatData {
  eyebrowSection: string
  eyebrowPage: string
  headline: string
  body1: string
  body2: string
  pillarsHeading: string
  pillarsTag: string
  pillars: Pillar[]
}

const ShedSvg = () => (
  <svg className="pl-shed" viewBox="0 0 367 391" aria-hidden="true">
    <polygon points="0,155 158,0 367,205 367,391 242,391 242,86 124,205 124,391 0,391" />
  </svg>
)

export default function What({ data }: { data: WhatData | null }) {
  const d = data ?? {
    eyebrowSection: 'What we do',
    eyebrowPage: 'Lifting baselines',
    headline: 'We invest in scalable ventures that lift ocean health.',
    body1: 'The world relies on the ocean more than it realises, and most of that reliance runs on inefficient, outdated technology. New Zealand has world-leading marine science that leaves the lab too rarely.',
    body2: 'Boatshed backs early-stage ventures that lift ocean health and return capital, with the patience, expertise and hands-on support they actually need.',
    pillarsHeading: 'Four strategic pillars',
    pillarsTag: 'Pre-seed to Series A',
    pillars: [
      { number: 'Pillar 01', title: 'Ocean data, analytics and monitoring', description: 'Ocean sensing, ports and logistics technology.' },
      { number: 'Pillar 02', title: 'Aquaculture technology and fisheries transition', description: 'Seafood science, technology and hardware.' },
      { number: 'Pillar 03', title: 'Biotechnology, marine bioproducts and fermentation', description: 'Biorefinery, fermentation and marine-derived alternatives.' },
      { number: 'Pillar 04', title: 'Upstream innovation', description: 'Technologies providing ecological outcomes.' },
    ],
  }

  return (
    <section id="what" aria-labelledby="what-title" className="wrap sec pl">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: '40px 80px', alignItems: 'end' }}>
        <div>
          <div className="bc-eyebrow">
            <span className="bc-eyebrow__section">{d.eyebrowSection}</span>
            <span className="bc-eyebrow__page">{d.eyebrowPage}</span>
          </div>
          <h2 id="what-title" className="ty-quote" style={{ marginTop: 48 }}>{d.headline}</h2>
        </div>
        <div>
          <p className="ty-body">{d.body1}</p>
          <p className="ty-body" style={{ marginTop: 16, fontWeight: 500, color: '#11304a' }}>{d.body2}</p>
        </div>
      </div>

      <div style={{ marginTop: 'clamp(56px, 7vw, 88px)', display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '16px 48px' }}>
        <h3 className="ty-spaced" style={{ fontSize: 'clamp(26px, 3.2vw, 44px)' }}>{d.pillarsHeading}</h3>
        <span className="bc-tag">{d.pillarsTag}</span>
      </div>

      <div className="pl-grid" role="list" style={{ marginTop: 40 }}>
        {d.pillars.map((p, i) => (
          <div key={i} className={`pl-item${i === 0 ? ' is-on' : ''}`} role="listitem">
            <div className="pl-yard">
              <p className="pl-cap">{p.number}</p>
              <ShedSvg />
            </div>
            <div className="pl-body">
              <span className="pl-num">{String(i + 1).padStart(2, '0')}</span>
              <h4 className="pl-title">{p.title}</h4>
              <p className="pl-desc">{p.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
