import { Link } from 'react-router-dom'
import Logo from './Logo'

/** Header and footer of every page except the home page. */
export default function PageShell({ mainClass, children }) {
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

      <main className={mainClass}>{children}</main>

      <footer className="legal-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} BrokerLoop. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
