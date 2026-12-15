import { createReader } from '@keystatic/core/reader'
import keystaticConfig from '../keystatic.config'

import Nav from '../components/Nav'
import Hero from '../components/sections/Hero'
import What from '../components/sections/What'
import WhyStats from '../components/sections/WhyStats'
import WhyCapital from '../components/sections/WhyCapital'
import Team from '../components/sections/Team'
import Ventures from '../components/sections/Ventures'
import Investors from '../components/sections/Investors'
import Contact from '../components/sections/Contact'
import Footer from '../components/Footer'
import ComingSoon from '../components/ComingSoon'
import PreviewBar from '../components/PreviewBar'
import { isEditor } from '../lib/editorAccess'
import type { Metadata } from 'next'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Loose = any

const reader = createReader(process.cwd(), keystaticConfig)

// While the site is not live, keep search engines out (editors' previews included).
export async function generateMetadata(): Promise<Metadata> {
  const settings = await reader.singletons.settings.read()
  return settings?.siteLive ? {} : { robots: { index: false, follow: false } }
}

export default async function Home() {
  const settings = await reader.singletons.settings.read()
  const siteLive = settings?.siteLive ?? false

  // Only read cookies when the site is hidden, so the live site stays statically rendered.
  const previewing = !siteLive && (await isEditor())
  if (!siteLive && !previewing) {
    return <ComingSoon data={settings as Loose} />
  }

  const [
    hero,
    what,
    whyStats,
    whyCapital,
    venturesIntro,
    investors,
    contact,
    footer,
    teamMembers,
    ventures,
  ] = await Promise.all([
    reader.singletons.hero.read(),
    reader.singletons.what.read(),
    reader.singletons.whyStats.read(),
    reader.singletons.whyCapital.read(),
    reader.singletons.venturesIntro.read(),
    reader.singletons.investors.read(),
    reader.singletons.contact.read(),
    reader.singletons.footer.read(),
    reader.collections.team.all(),
    reader.collections.ventures.all(),
  ])

  return (
    <div className="t-sail" style={{ width: '100%', fontFamily: 'var(--font-body)', overflowX: 'hidden' }}>
      {previewing && <PreviewBar />}
      <Nav />
      <main>
        <Hero data={hero as Loose} />
        <What data={what as Loose} />
        <WhyStats data={whyStats as Loose} />
        <WhyCapital data={whyCapital as Loose} />
        <Team members={teamMembers as Loose} />
        <Ventures intro={venturesIntro as Loose} ventures={ventures as Loose} />
        <Investors data={investors as Loose} />
        <Contact data={contact as Loose} />
      </main>
      <Footer data={footer as Loose} />
    </div>
  )
}
