interface Mismatch { number: string; title: string; body: string }

interface WhyCapitalData {
  eyebrowSection: string
  eyebrowPage: string
  headline: string
  body1: string
  body2: string
  mismatches: Mismatch[]
  closingStatement: string
  closingSummary: string
}

export default function WhyCapital({ data }: { data: WhyCapitalData | null }) {
  const d = data ?? {
    eyebrowSection: 'Why we do it',
    eyebrowPage: 'Why specialist capital',
    headline: 'The blue economy needs seaworthy capital.',
    body1: 'Shaped by the natural environment, blue economy ventures are science, technology and hardware heavy, and often require complex business models.',
    body2: 'Generalist venture capital meets them with three structural mismatches.',
    mismatches: [
      { number: '01', title: 'Timeline', body: 'Closed-end funds run on a 10-year clock. Data platforms, aquaculture infrastructure, hardware and marine biotechnology need longer to compound fully.' },
      { number: '02', title: 'Capability', body: 'Spread across sectors, generalist investors often lack the domain expertise to understand the science, technology or operations behind the businesses they back.' },
      { number: '03', title: 'Expectations', body: 'Software, and now AI, set a precedent for hyper-growth. Applied to ocean ventures, it misaligns investors, founders and employees.' },
    ],
    closingStatement: 'Capturing the upside requires specialist capital.',
    closingSummary: 'Boatshed Capital addresses these opportunities with specialist capital, sector-specific expertise and on-water experience.',
  }

  return (
    <section aria-labelledby="mm-title" className="wrap sec">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: '40px 80px', alignItems: 'end' }}>
        <div>
          <div className="bc-eyebrow">
            <span className="bc-eyebrow__section">{d.eyebrowSection}</span>
            <span className="bc-eyebrow__page">{d.eyebrowPage}</span>
          </div>
          <h2 id="mm-title" className="ty-quote" style={{ marginTop: 48 }}>{d.headline}</h2>
        </div>
        <div>
          <p className="ty-body">{d.body1}</p>
          <p className="ty-body" style={{ marginTop: 16, fontWeight: 500, color: '#11304a' }}>{d.body2}</p>
        </div>
      </div>

      <ol className="mm-grid">
        {d.mismatches.map((m, i) => (
          <li key={i} className="mm-item">
            <div className="mm-meta">
              <b>{m.number}</b>Mismatch
            </div>
            <h3 className="mm-title">{m.title}</h3>
            <p className="mm-body">{m.body}</p>
          </li>
        ))}
      </ol>

      <div className="mm-close">
        <p className="mm-line">{d.closingStatement}</p>
        <p className="mm-sum">{d.closingSummary}</p>
      </div>
    </section>
  )
}
