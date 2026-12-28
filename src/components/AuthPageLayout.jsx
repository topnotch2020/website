import PageShell from './PageShell'

export default function AuthPageLayout({ badge = 'Account', title, subtitle, children, footer }) {
  return (
    <PageShell mainClass="auth-main">
      <div className="container auth-container">
        <div className="auth-card">
          <div className="auth-card-header">
            <span className="section-badge">{badge}</span>
            <h1>{title}</h1>
            {subtitle ? <p className="auth-subtitle">{subtitle}</p> : null}
          </div>
          {children}
        </div>
        {footer}
      </div>
    </PageShell>
  )
}
