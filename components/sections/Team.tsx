import Image from 'next/image'

interface TeamMember {
  slug: string
  entry: {
    name: string
    role: string
    roleColor: string
    bio: string
    photo: string | null
    photoPosition: string
    isSpecialCard: boolean
    cardTitle: string
    order: number
  }
}

interface TeamData {
  eyebrowSection: string
  eyebrowPage: string
  headline: string
  lead: string
}

export default function Team({ members }: { members: TeamMember[] }) {
  const sorted = [...members].sort((a, b) => a.entry.order - b.entry.order)

  return (
    <section id="team" className="t-navy" aria-labelledby="team-title">
      <div className="wrap sec">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: '40px 80px', alignItems: 'end' }}>
          <div>
            <div className="bc-eyebrow">
              <span className="bc-eyebrow__section">Who is doing it</span>
              <span className="bc-eyebrow__page">The team</span>
            </div>
            <h2 id="team-title" className="ty-quote" style={{ marginTop: 48 }}>Built in the boatshed.</h2>
          </div>
          <p className="ty-lead" style={{ fontSize: 'clamp(20px, 2vw, 26px)' }}>
            We're both investors and entrepreneurs who know the science, the supply chains and the sea.
          </p>
        </div>

        <div style={{ marginTop: 'clamp(48px, 6vw, 80px)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '48px 32px' }}>
          {sorted.map((m) => {
            const e = m.entry
            if (e.isSpecialCard) {
              return (
                <article key={m.slug} style={{ display: 'flex', flexDirection: 'column' }}>
                  {e.photo && (
                    <Image
                      src={e.photo}
                      alt={e.cardTitle || 'Team photo'}
                      width={740}
                      height={1080}
                      style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '1 / 1', objectFit: 'cover', objectPosition: e.photoPosition || 'center 30%' }}
                    />
                  )}
                  <h3 className="ty-h2" style={{ marginTop: 24, color: '#f2f0ea' }}>{e.cardTitle}</h3>
                  <p className="ty-small" style={{ marginTop: 16 }}>{e.bio}</p>
                </article>
              )
            }
            return (
              <article key={m.slug}>
                {e.photo && (
                  <Image
                    src={e.photo}
                    alt={e.name}
                    width={640}
                    height={800}
                    style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '1 / 1', objectFit: 'cover', objectPosition: e.photoPosition || 'center 25%' }}
                  />
                )}
                <h3 style={{ margin: '24px 0 0', fontFamily: 'var(--font-headline)', fontWeight: 400, fontSize: 24, lineHeight: 1.15, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#f2f0ea' }}>
                  {e.name}
                </h3>
                <p className="ty-label" style={{ marginTop: 6, color: e.roleColor === 'lime' ? '#ddf23c' : '#a0b4c2' }}>{e.role}</p>
                <p className="ty-small" style={{ marginTop: 16 }}>{e.bio}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
