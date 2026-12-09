import Image from 'next/image'

interface InvestorCard { tag: string; tagHighlight: boolean; title: string; description: string }

interface InvestorsData {
  eyebrowSection: string
  eyebrowPage: string
  headline: string
  body: string
  backgroundImage: string | null
  cards: InvestorCard[]
  ctaLabel: string
  ctaBody: string
  ctaButtonText: string
  ctaButtonHref: string
}

export default function Investors({ data }: { data: InvestorsData | null }) {
  const d = data ?? {
    eyebrowSection: 'Investors',
    eyebrowPage: 'Boatshed Capital Fund 1',
    headline: 'A small, mission-aligned group of investors.',
    body: 'Fund 1 is a New Zealand Limited Partnership with a term built for ventures that compound over 12 to 15 years. First close is planned for 1 July 2027.',
    backgroundImage: '/images/investors-bg.jpg',
    cards: [
      { tag: 'Wholesale only', tagHighlight: true, title: 'Wholesale investors', description: 'Every investor qualifies under Schedule 1 of the Financial Markets Conduct Act 2013.' },
      { tag: 'Mandate', tagHighlight: false, title: 'A blue or impact mandate', description: 'We focus on investors who already hold one, and who want returns and ocean health reported side by side.' },
      { tag: 'Partnership', tagHighlight: false, title: 'More than capital', description: 'Capital is table stakes. We look for investors who bring meaningful value to the table, and decade-plus patience.' },
    ],
    ctaLabel: 'Interested in investing?',
    ctaBody: 'Speak to Hamish or Will to find out how Fund 1 could fit alongside your existing portfolio.',
    ctaButtonText: 'Get in touch',
    ctaButtonHref: '#contact',
  }

  return (
    <section id="investors" className="gs" aria-labelledby="investors-title">
      {d.backgroundImage && (
        <Image
          className="gs-bg"
          src={d.backgroundImage}
          alt=""
          fill
          style={{ objectFit: 'cover' }}
          aria-hidden="true"
        />
      )}
      <div className="wrap sec" style={{ position: 'relative' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: '40px 80px', alignItems: 'end' }}>
          <div>
            <div className="bc-eyebrow">
              <span className="bc-eyebrow__section" style={{ color: '#f2f0ea' }}>{d.eyebrowSection}</span>
              <span className="bc-eyebrow__page" style={{ color: '#f2f0ea' }}>{d.eyebrowPage}</span>
            </div>
            <h2 id="investors-title" className="ty-quote" style={{ marginTop: 48, color: '#f2f0ea' }}>{d.headline}</h2>
          </div>
          <p className="ty-body" style={{ color: '#f2f0ea' }}>{d.body}</p>
        </div>

        <ul className="gs-list" style={{ listStyle: 'none', padding: 0 }}>
          {d.cards.map((c, i) => (
            <li key={i} className="gs-card">
              <span className={`gs-tag${c.tagHighlight ? ' gs-tag--hv' : ''}`}>{c.tag}</span>
              <h3 className="gs-t">{c.title}</h3>
              <p className="gs-d">{c.description}</p>
            </li>
          ))}
        </ul>

        <div className="gs-whole">
          <div>
            <p className="ty-label" style={{ color: '#a0b4c2' }}>{d.ctaLabel}</p>
            <p className="ty-body" style={{ marginTop: 8, color: '#f2f0ea', maxWidth: '44ch' }}>{d.ctaBody}</p>
          </div>
          <a className="bc-button bc-button--primary" href={d.ctaButtonHref}>{d.ctaButtonText}</a>
        </div>
      </div>
    </section>
  )
}
