'use client'

import Image from 'next/image'
import { useState } from 'react'

interface ContactPerson { name: string; role: string; phone: string; email: string }

interface ContactData {
  eyebrowSection: string
  eyebrowPage: string
  headline: string
  body: string
  contacts: ContactPerson[]
  emailAddress: string
  emailDomain: string
  contactPhoto: string | null
  formHeading: string
  formButtonText: string
  formSuccessMessage: string
}

export default function Contact({ data }: { data: ContactData | null }) {
  const d = data ?? {
    eyebrowSection: 'Contact',
    eyebrowPage: 'Get in touch',
    headline: 'Investing in the rising tide.',
    body: 'Founders, researchers, co-investors and wholesale investors: tell us what you\'re working on.',
    contacts: [
      { name: 'Hamish Howard', role: 'Partner', phone: '+64 21 802 470', email: '' },
      { name: 'Dr Will McKay', role: 'Partner', phone: '+64 21 112 2715', email: '' },
    ],
    emailAddress: 'info@boatshedcapital.com',
    emailDomain: 'boatshedcapital.com',
    contactPhoto: '/images/contact-bg.jpg',
    formHeading: 'Send us a message',
    formButtonText: 'Send message',
    formSuccessMessage: 'Thanks! We\'ll be in touch soon.',
  }

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')
    const form = e.currentTarget
    const formData = new FormData(form)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          message: formData.get('message'),
        }),
      })
      const json = await res.json()
      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
        setErrorMsg(json.error ?? 'Something went wrong.')
      }
    } catch {
      setStatus('error')
      setErrorMsg('Network error. Please try again.')
    }
  }

  return (
    <section id="contact" className="t-navy" aria-labelledby="contact-title" style={{ display: 'flex', flexWrap: 'wrap' }}>
      <div style={{ flex: '1 1 600px', minWidth: 0, display: 'flex' }}>
        <div className="sec" style={{ width: '100%', paddingLeft: 'var(--edge)', paddingRight: 'var(--gutter)', boxSizing: 'border-box' }}>
          <div className="bc-eyebrow">
            <span className="bc-eyebrow__section">{d.eyebrowSection}</span>
            <span className="bc-eyebrow__page">{d.eyebrowPage}</span>
          </div>
          <h2 id="contact-title" className="ty-quote" style={{ marginTop: 48 }}>{d.headline}</h2>
          <p className="ty-body" style={{ marginTop: 24, maxWidth: 560 }}>{d.body}</p>

          <div style={{ marginTop: 48, background: '#1c1e1f', padding: 28, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))', gap: 24 }}>
            {d.contacts.map((c, i) => (
              <div key={i}>
                <p className="ty-label">{c.name}</p>
                <p className="ty-caption" style={{ marginTop: 2 }}>{c.role}</p>
                {c.phone && (
                  <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="ty-small" style={{ display: 'inline-block', marginTop: 10, color: '#f2f0ea', lineHeight: '44px', whiteSpace: 'nowrap' }}>
                    {c.phone}
                  </a>
                )}
              </div>
            ))}
            <div>
              <p className="ty-label">Email</p>
              <p className="ty-caption" style={{ marginTop: 2 }}>{d.emailDomain}</p>
              <a href={`mailto:${d.emailAddress}`} className="ty-small" style={{ display: 'inline-block', marginTop: 10, color: '#ddf23c', lineHeight: '44px' }}>
                {d.emailAddress}
              </a>
            </div>
          </div>

          <div style={{ marginTop: 40 }}>
            <p className="ty-h2" style={{ marginBottom: 24 }}>{d.formHeading}</p>
            {status === 'success' ? (
              <p className="contact-form-status contact-form-status--success">{d.formSuccessMessage}</p>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Your name" required aria-label="Your name" />
                <input type="email" name="email" placeholder="Email address" required aria-label="Email address" />
                <textarea name="message" placeholder="Tell us what you're working on" required aria-label="Message" />
                {status === 'error' && (
                  <p className="contact-form-status contact-form-status--error">{errorMsg}</p>
                )}
                <div>
                  <button type="submit" className="bc-button bc-button--primary" disabled={status === 'loading'}>
                    {status === 'loading' ? 'Sending…' : d.formButtonText}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <div style={{ flex: '1 1 360px', minWidth: 0, minHeight: 420, position: 'relative' }}>
        {d.contactPhoto && (
          <Image
            className="photo"
            src={d.contactPhoto}
            alt="Buoys and pots on a wharf"
            fill
            style={{ objectFit: 'cover' }}
          />
        )}
      </div>
    </section>
  )
}
