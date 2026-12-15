import type { Metadata } from 'next'
import { Inter, Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })

export const metadata: Metadata = {
  title: 'Boatshed Capital',
  description: 'Specialist blue economy investors from Aotearoa New Zealand. We invest in founders building the blue economy, from New Zealand for the world.',
  openGraph: {
    title: 'Boatshed Capital',
    description: 'Specialist blue economy investors from Aotearoa New Zealand.',
    url: 'https://boatshedcapital.com',
    siteName: 'Boatshed Capital',
    locale: 'en_NZ',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ '--font-headline': `${inter.style.fontFamily}, Arial, sans-serif`, '--font-body': `${manrope.style.fontFamily}, Arial, sans-serif` } as React.CSSProperties}>
      <body className={`${inter.variable} ${manrope.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
