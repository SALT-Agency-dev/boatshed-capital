import Image from 'next/image'
import RooflinePattern from './RooflinePattern'

interface ComingSoonData {
  comingSoonHeadline?: string
  comingSoonMessage?: string
  comingSoonEmail?: string
}

export default function ComingSoon({ data }: { data: ComingSoonData | null }) {
  const headline = data?.comingSoonHeadline || 'Coming soon.'
  const message =
    data?.comingSoonMessage ||
    'Specialist blue economy investors from Aotearoa New Zealand. Our new website is on its way.'
  const email = data?.comingSoonEmail

  return (
    <div
      className="t-navy"
      style={{ minHeight: '100vh', display: 'flex', flexWrap: 'wrap', fontFamily: 'var(--font-body)', overflowX: 'hidden' }}
    >
      <main
        style={{
          flex: '1 1 520px',
          minWidth: 0,
          padding: 'clamp(40px, 6vw, 96px) var(--gutter)',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 64,
        }}
      >
        <Image
          src="/images/logo-light.svg"
          alt="Boatshed Capital"
          width={180}
          height={48}
          priority
          style={{ display: 'block', width: 180, height: 'auto' }}
        />

        <div>
          <h1 className="ty-display">{headline}</h1>
          <p className="ty-lead" style={{ marginTop: 32, maxWidth: 580 }}>{message}</p>
          {email && (
            <p className="ty-body" style={{ marginTop: 32 }}>
              <a href={`mailto:${email}`} style={{ color: 'var(--link)' }}>{email}</a>
            </p>
          )}
        </div>

        <a href="/keystatic" className="ty-small" style={{ color: 'var(--text-muted)' }}>
          Editor? Sign in to preview the site
        </a>
      </main>

      <div
        aria-hidden="true"
        style={{ flex: '1 1 420px', minWidth: 0, padding: 28, boxSizing: 'border-box', display: 'flex', alignItems: 'center' }}
      >
        <RooflinePattern />
      </div>
    </div>
  )
}
