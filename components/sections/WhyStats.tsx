import Image from 'next/image'

interface Stat { figure: string; caption: string; highlight: boolean }

interface WhyStatsData {
  eyebrowSection: string
  eyebrowPage: string
  headline: string
  backgroundImage: string | null
  stats: Stat[]
  pullQuote: string
  footnotes: string
}

export default function WhyStats({ data }: { data: WhyStatsData | null }) {
  const d = data ?? {
    eyebrowSection: 'Why we do it',
    eyebrowPage: 'Immense and underserved',
    headline: 'The blue economy is immense and underserved.',
    backgroundImage: '/images/why-bg.jpg',
    stats: [
      { figure: '7th', caption: 'If the ocean were a country, its economy (US$2.5T a year) would be the world\'s 7th largest.¹', highlight: false },
      { figure: '90%', caption: 'Of global cargo is carried by sea.²', highlight: false },
      { figure: '<2%', caption: 'Of global climate finance goes to ocean-based solutions.³', highlight: true },
    ],
    pullQuote: 'Blue economy industries run on inefficient, outdated technology. The opportunity for improvement is substantial.',
    footnotes: '¹ BCG and WWF, Reviving the Ocean Economy (2015). ² IMO, via UN News (May 2025). ³ Ocean Conservancy (2025), citing Project Syndicate (2024).',
  }

  return (
    <section id="why" className="t-anti" aria-labelledby="why-title" style={{ position: 'relative', overflow: 'hidden' }}>
      {d.backgroundImage && (
        <Image
          className="photo"
          src={d.backgroundImage}
          alt=""
          fill
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          aria-hidden="true"
        />
      )}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'rgba(28, 30, 31, 0.45)' }} />
      <div className="wrap sec" style={{ position: 'relative' }}>
        <div className="bc-eyebrow">
          <span className="bc-eyebrow__section">{d.eyebrowSection}</span>
          <span className="bc-eyebrow__page">{d.eyebrowPage}</span>
        </div>
        <h2 id="why-title" className="ty-quote" style={{ marginTop: 48, maxWidth: 1000 }}>{d.headline}</h2>
        <div style={{ marginTop: 'clamp(48px, 6vw, 80px)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '48px 40px' }}>
          {d.stats.map((s, i) => (
            <div key={i} className="bc-stat">
              <div className={`bc-stat__figure${s.highlight ? ' bc-stat__figure--highlight' : ''}`} style={{ fontSize: 'clamp(56px, 6vw, 84px)' }}>{s.figure}</div>
              <div className="bc-stat__caption" style={{ fontSize: 16, lineHeight: '24px' }}>{s.caption}</div>
            </div>
          ))}
        </div>
        <p className="ty-lead" style={{ marginTop: 'clamp(48px, 6vw, 72px)', maxWidth: 860, fontSize: 'clamp(21px, 2.2vw, 28px)', color: '#ddf23c' }}>{d.pullQuote}</p>
        <p className="ty-caption" style={{ marginTop: 40, maxWidth: 1000 }}>{d.footnotes}</p>
      </div>
    </section>
  )
}
