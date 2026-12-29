import { useState } from 'react'
import { postJson } from '../api/client.js'
import { APP_STORE_URL, GOOGLE_PLAY_URL, IS_APP_LIVE } from '../constants/storeLinks.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const STORES = [
  {
    name: 'Google Play',
    action: 'Get it on',
    url: GOOGLE_PLAY_URL,
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
        <path d="M4 2.6v18.8L13.4 12z" fill="#4285f4" />
        <path d="M4 2.6 13.4 12l3.2-3.2L5.2 2.1C4.7 1.8 4 2 4 2.6z" fill="#34a853" />
        <path d="M4 21.4 13.4 12l3.2 3.2L5.2 21.9c-.5.3-1.2.1-1.2-.5z" fill="#ea4335" />
        <path d="M16.6 8.8 13.4 12l3.2 3.2 4-2.3c.8-.4.8-1.4 0-1.8z" fill="#fbbc04" />
      </svg>
    ),
  },
  {
    name: 'App Store',
    action: 'Download on the',
    url: APP_STORE_URL,
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
    ),
  },
]

function StoreButton({ name, action, url, icon }) {
  const content = (
    <>
      {icon}
      <span className="store-btn-text">
        <span>{url ? action : 'Coming soon'}</span>
        <strong>{name}</strong>
      </span>
    </>
  )
  return url ? (
    <a href={url} className="store-btn">{content}</a>
  ) : (
    <div className="store-btn store-btn-soon">{content}</div>
  )
}

function WaitlistForm() {
  const [email, setEmail]     = useState('')
  const [msg, setMsg]         = useState({ text: '', type: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMsg({ text: '', type: '' })

    if (!email.trim()) {
      setMsg({ text: 'Please enter your email address.', type: 'error' })
      return
    }
    if (!EMAIL_RE.test(email.trim())) {
      setMsg({ text: 'Please enter a valid email address.', type: 'error' })
      return
    }

    setLoading(true)
    try {
      await postJson('/marketing/waitlist', { email: email.trim(), source: 'website' })
      setMsg({ text: "You're on the list. We'll email you when BrokerLoop is live.", type: 'success' })
      setEmail('')
    } catch (error) {
      setMsg({ text: error.message, type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="waitlist-wrap">
      <p className="waitlist-label">Leave your email and we will tell you when the app is live.</p>
      <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
        <input
          type="email"
          className="waitlist-input"
          placeholder="Enter your email address"
          aria-label="Email address"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Submitting…' : 'Notify Me'}
        </button>
      </form>
      {msg.text && (
        <div className={`form-msg ${msg.type}`} role="alert" aria-live="polite">
          {msg.text}
        </div>
      )}
    </div>
  )
}

export default function Download() {
  return (
    <section className="section download-section" id="download">
      <div className="container">
        <div className="download-inner reveal" data-anim="fade-up">
          <span className="section-badge section-badge-blue">Get the App</span>
          {IS_APP_LIVE ? (
            <>
              <h2>Download BrokerLoop.<br /><span className="text-accent">It's Free.</span></h2>
              <p>For real estate brokers in Pune, on Android and iPhone.</p>
            </>
          ) : (
            <>
              <h2>BrokerLoop Is <span className="text-accent">Coming to Pune</span></h2>
              <p>The app for real estate brokers, soon on Android and iPhone.</p>
            </>
          )}

          <div className="store-buttons">
            {STORES.map((store) => <StoreButton key={store.name} {...store} />)}
          </div>

          {!IS_APP_LIVE && <WaitlistForm />}
        </div>
      </div>
    </section>
  )
}
