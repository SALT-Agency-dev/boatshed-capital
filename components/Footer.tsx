import Image from 'next/image'

interface LegalSection { heading: string; body: string }

interface FooterData {
  logoDark: string | null
  tagline: string
  companyName: string
  disclaimer: string
  copyrightYear: string
  emailAddress: string
  websiteUrl: string
  legalSections: LegalSection[]
}

export default function Footer({ data }: { data: FooterData | null }) {
  const d = data ?? {
    logoDark: '/images/logo-dark.svg',
    tagline: 'Specialist blue economy investors from Aotearoa New Zealand.',
    companyName: 'Boatshed Capital Management Limited',
    disclaimer: 'Information about Boatshed Capital Fund 1 is for wholesale investors only, within the meaning of Schedule 1 of the Financial Markets Conduct Act 2013. Nothing on this site is an offer of financial products.',
    copyrightYear: '2026',
    emailAddress: 'info@boatshedcapital.com',
    websiteUrl: 'boatshedcapital.com',
    legalSections: [],
  }

  return (
    <>
      {d.legalSections.length > 0 && (
        <section aria-labelledby="info-title" className="wrap" style={{ paddingTop: 56, paddingBottom: 56 }}>
          <details style={{ borderTop: '1px solid #11304a', borderBottom: '1px solid #11304a' }}>
            <summary style={{ padding: '20px 0', minHeight: 44, boxSizing: 'border-box' }}>
              <span id="info-title" className="ty-h2">Important information</span>
            </summary>
            <div style={{ paddingBottom: 32, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '24px 48px' }}>
              {d.legalSections.map((s, i) => (
                <div key={i}>
                  <p className="ty-label">{s.heading}</p>
                  <p className="ty-small" style={{ marginTop: 8 }}>{s.body}</p>
                </div>
              ))}
            </div>
          </details>
        </section>
      )}

      <footer className="t-anti foot">
        <div className="wrap" style={{ paddingTop: 56, paddingBottom: 40 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 40 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {d.logoDark ? (
                <Image src={d.logoDark} alt="Boatshed Capital" width={220} height={59} style={{ width: 220, height: 'auto' }} />
              ) : null}
              <p className="ty-small" style={{ maxWidth: 280 }}>{d.tagline}</p>
            </div>
            <nav aria-label="Footer" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <a className="ty-label" href="#what" style={{ color: '#f2f0ea', lineHeight: '30px' }}>What we do</a>
              <a className="ty-label" href="#team" style={{ color: '#f2f0ea', lineHeight: '30px' }}>Team</a>
              <a className="ty-label" href="#ventures" style={{ color: '#f2f0ea', lineHeight: '30px' }}>Ventures</a>
              <a className="ty-label" href="#investors" style={{ color: '#f2f0ea', lineHeight: '30px' }}>Investors</a>
            </nav>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <a className="ty-label" href={`https://${d.websiteUrl}`} style={{ color: '#f2f0ea', lineHeight: '30px' }}>{d.websiteUrl}</a>
              <a className="ty-label" href={`mailto:${d.emailAddress}`} style={{ color: '#f2f0ea', lineHeight: '30px', textTransform: 'none', letterSpacing: '0.04em' }}>{d.emailAddress}</a>
            </div>
          </div>
          <div style={{ marginTop: 56, paddingTop: 20, borderTop: '1px solid #8d9093', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px 32px' }}>
            <p className="ty-caption" style={{ maxWidth: 760 }}>{d.companyName}. {d.disclaimer}</p>
            <p className="ty-caption">© {d.copyrightYear} Boatshed Capital</p>
          </div>
        </div>
      </footer>
    </>
  )
}
