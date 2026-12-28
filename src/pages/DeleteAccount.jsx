import { Link } from 'react-router-dom'
import Logo from '../components/Logo'
import { buildMailto, SUPPORT_EMAIL, SUPPORT_MAILTO } from '../constants/support.js'
import { usePageTitle } from '../hooks/usePageTitle.js'

const IN_APP_STEPS = [
  'Open BrokerLoop and sign in.',
  'On Home, tap the profile icon at the top right.',
  'Scroll to Settings and tap Delete Account.',
  'Tap Delete, then DELETE to confirm.',
]

const DELETED_DATA = [
  'Your name, email, phone number, date of birth and password',
  'Your favourites and preferred areas',
  'Your notifications and registered devices',
]

export default function DeleteAccount() {
  usePageTitle('Delete Account')

  return (
    <div className="legal-page">
      <header className="legal-header">
        <div className="container legal-header-inner">
          <Link to="/" className="legal-logo-link">
            <Logo />
          </Link>
          <Link to="/" className="btn btn-ghost legal-back">
            ← Back to Home
          </Link>
        </div>
      </header>

      <main className="legal-main">
        <div className="container legal-container">
          <div className="legal-hero">
            <span className="section-badge">Account</span>
            <h1>Delete Your BrokerLoop Account</h1>
            <p>How to delete your account, and what happens to your data.</p>
          </div>

          <div className="legal-sections">
            <article className="legal-section">
              <h2>In the app</h2>
              <ol className="legal-list">
                {IN_APP_STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p>Your account is deleted straight away.</p>
            </article>

            <article className="legal-section">
              <h2>Without the app</h2>
              <p>
                Email <a href={buildMailto(SUPPORT_EMAIL, 'BrokerLoop Account Deletion Request')}>{SUPPORT_EMAIL}</a>{' '}
                from your registered address, with the name and phone number on your account. Once we
                confirm it is you, we will delete the account within 7 business days.
              </p>
            </article>

            <article className="legal-section">
              <h2>What is deleted</h2>
              <ul className="legal-list">
                {DELETED_DATA.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="legal-section">
              <h2>Your listings</h2>
              <p>
                Your listings leave BrokerLoop straight away. Some listing details and photos stay in
                our systems for now. Email us if you want them removed.
              </p>
            </article>

            <article className="legal-section">
              <h2>What we may keep</h2>
              <p>Records that the law requires us to keep, only for as long as it requires.</p>
            </article>

            <article className="legal-section">
              <h2>Important</h2>
              <p>Deletion cannot be undone. To use BrokerLoop again you will need a new account.</p>
            </article>
          </div>

          <p className="legal-updated">
            Questions? Visit our <Link to="/#faq">FAQ</Link> or contact{' '}
            <a href={SUPPORT_MAILTO}>{SUPPORT_EMAIL}</a>.
          </p>
        </div>
      </main>

      <footer className="legal-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} BrokerLoop. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
