import Image from 'next/image'

interface TableRow { heading: string; value: string }
interface Founder { name: string; photo: string | null }

interface VenturesIntroData {
  eyebrowSection: string
  eyebrowPage: string
  headline: string
  body: string
  tableRows: TableRow[]
  alsoLabel: string
  alsoTags: string[]
}

interface VentureEntry {
  slug: string
  entry: {
    name: string
    label: string
    logo: string | null
    description: string
    tableRows: TableRow[]
    founders: Founder[]
    order: number
  }
}

export default function Ventures({ intro, ventures }: { intro: VenturesIntroData | null; ventures: VentureEntry[] }) {
  const d = intro ?? {
    eyebrowSection: 'Ventures',
    eyebrowPage: 'Who we invest in',
    headline: 'Founders and researchers building the blue economy.',
    body: 'Any venture that utilises, enables or protects aquatic environments, from ocean to river to farm runoff. We\'ve been where founders are, and they keep control of what matters.',
    tableRows: [
      { heading: 'Stage', value: 'Pre-seed to Series A. We lead, then follow.' },
      { heading: 'Geography', value: 'New Zealand first' },
      { heading: 'First cheques', value: 'Up to NZD 1.5M, with 50% of the fund reserved for follow-on' },
      { heading: 'Support', value: 'Very hands-on: venture building and patient capital that enables rather than dictates growth' },
    ],
    alsoLabel: 'Also in the boatshed',
    alsoTags: ['Bio Innovations', 'FIT_FISH', 'Gyre'],
  }

  const sorted = [...ventures].sort((a, b) => a.entry.order - b.entry.order)

  return (
    <section id="ventures" aria-labelledby="ventures-title" className="wrap sec">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: '40px 80px', alignItems: 'end' }}>
        <div>
          <div className="bc-eyebrow">
            <span className="bc-eyebrow__section">{d.eyebrowSection}</span>
            <span className="bc-eyebrow__page">{d.eyebrowPage}</span>
          </div>
          <h2 id="ventures-title" className="ty-quote" style={{ marginTop: 48 }}>{d.headline}</h2>
        </div>
        <p className="ty-body">{d.body}</p>
      </div>

      {d.tableRows.length > 0 && (
        <div style={{ marginTop: 'clamp(40px, 5vw, 64px)' }}>
          <table className="bc-table" style={{ width: '100%' }}>
            <tbody>
              {d.tableRows.map((r, i) => (
                <tr key={i}>
                  <th scope="row" style={{ width: '26%' }}>{r.heading}</th>
                  <td>{r.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {sorted.map((v) => {
        const e = v.entry
        return (
          <div key={v.slug} className="t-navy" style={{ marginTop: 'clamp(56px, 7vw, 96px)', padding: 'clamp(32px, 5vw, 64px)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap: '40px 64px', alignItems: 'start' }}>
              <div>
                {e.label && <p className="ty-label" style={{ color: '#ddf23c' }}>{e.label}</p>}
                {e.logo && (
                  <Image src={e.logo} alt={e.name} width={704} height={112} style={{ display: 'block', width: '100%', maxWidth: 300, height: 'auto', marginTop: 28 }} />
                )}
                <p className="ty-lead" style={{ marginTop: 28, fontSize: 'clamp(20px, 2vw, 26px)' }}>{e.description}</p>
                {e.tableRows.length > 0 && (
                  <table className="bc-table" style={{ width: '100%', marginTop: 28 }}>
                    <tbody>
                      {e.tableRows.map((r, i) => (
                        <tr key={i}>
                          <th scope="row" style={{ width: '34%' }}>{r.heading}</th>
                          <td>{r.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
              {e.founders.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 16 }}>
                  {e.founders.map((f, i) => (
                    <figure key={i} style={{ margin: 0 }}>
                      {f.photo && (
                        <Image src={f.photo} alt={f.name} width={450} height={450} style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '1 / 1', objectFit: 'cover' }} />
                      )}
                      <figcaption className="ty-label" style={{ marginTop: 12 }}>{f.name}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </div>
        )
      })}

      {(d.alsoLabel || d.alsoTags.length > 0) && (
        <div style={{ marginTop: 'clamp(32px, 4vw, 48px)', borderTop: '1px solid rgba(160, 180, 194, 0.5)', paddingTop: 24, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 28px' }}>
          {d.alsoLabel && <p className="ty-label" style={{ color: '#a0b4c2' }}>{d.alsoLabel}</p>}
          {d.alsoTags.map((tag, i) => (
            <span key={i} className="bc-tag">{tag}</span>
          ))}
        </div>
      )}
    </section>
  )
}
