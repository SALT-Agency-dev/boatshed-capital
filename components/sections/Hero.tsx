import RooflinePattern from '../RooflinePattern'

interface HeroData {
  eyebrowSection: string
  eyebrowPage: string
  headline: string
  lead: string
  body: string
  cta1Text: string
  cta1Href: string
  cta2Text: string
  cta2Href: string
}

export default function Hero({ data }: { data: HeroData | null }) {
  const d = data ?? {
    eyebrowSection: 'Who we are',
    eyebrowPage: 'Specialist blue economy investors',
    headline: 'Seaworthy investments.',
    lead: 'We invest in founders building the blue economy, from New Zealand for the world.',
    body: 'Boatshed Capital is a specialist blue economy investor based in Aotearoa New Zealand. Founded by Hamish Howard and Dr Will McKay, it backs early-stage ventures that lift ocean health, with hands-on support from people who have worked at sea, in labs and in startups.',
    cta1Text: 'What we do',
    cta1Href: '#what',
    cta2Text: 'For investors',
    cta2Href: '#investors',
  }

  return (
    <section id="who" className="t-navy" aria-labelledby="who-title" style={{ display: 'flex', flexWrap: 'wrap', borderTop: '1px solid rgba(160, 180, 194, 0.5)' }}>
      <div style={{ flex: '1 1 520px', minWidth: 0, overflow: 'hidden', display: 'flex' }}>
        <div style={{ width: '100%', padding: 'clamp(56px, 8vw, 112px) var(--gutter) clamp(56px, 8vw, 112px) var(--edge)', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div className="bc-eyebrow">
            <span className="bc-eyebrow__section">{d.eyebrowSection}</span>
            <span className="bc-eyebrow__page">{d.eyebrowPage}</span>
          </div>
          <h1 id="who-title" className="ty-display" style={{ marginTop: 48 }}>{d.headline}</h1>
          <p className="ty-lead" style={{ marginTop: 32, maxWidth: 580 }}>{d.lead}</p>
          <p className="ty-body" style={{ marginTop: 24, maxWidth: 580, color: '#a0b4c2' }}>{d.body}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', marginTop: 40 }}>
            <a className="bc-button bc-button--primary" href={d.cta1Href}>{d.cta1Text}</a>
            <a className="bc-button bc-button--secondary" href={d.cta2Href}>{d.cta2Text}</a>
          </div>
        </div>
      </div>
      <div aria-hidden="true" style={{ flex: '1 1 420px', minWidth: 0, padding: 28, boxSizing: 'border-box', display: 'flex', alignItems: 'center' }}>
        <RooflinePattern />
      </div>
    </section>
  )
}
