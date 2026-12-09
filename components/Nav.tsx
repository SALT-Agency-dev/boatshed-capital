import Image from 'next/image'
import Link from 'next/link'

export default function Nav() {
  return (
    <header className="t-navy nav">
      <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px 32px', paddingTop: 20, paddingBottom: 20 }}>
        <Link href="#who" aria-label="Boatshed Capital, back to top" style={{ display: 'flex', alignItems: 'center', minHeight: 44 }}>
          <Image src="/images/logo-light.svg" alt="Boatshed Capital" width={180} height={48} style={{ display: 'block', width: 180, height: 'auto' }} />
        </Link>
        <nav aria-label="Main" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 26px' }}>
          <a className="nl" href="#what">What we do</a>
          <a className="nl" href="#why">Why</a>
          <a className="nl" href="#team">Team</a>
          <a className="nl" href="#ventures">Ventures</a>
          <a className="nl" href="#investors">Investors</a>
          <a className="bc-button bc-button--primary" href="#contact">Get in touch</a>
        </nav>
      </div>
    </header>
  )
}
