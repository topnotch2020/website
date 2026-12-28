const BENEFITS = [
  { strong: '20 listing slots:', text: '10 for rent and 10 for sale' },
  { strong: 'Expiry reminders:', text: 'rentals run for 30 days and sales for 60, and we remind you before they end' },
  { strong: 'Easy renewal:', text: 'renew an expired listing from My Listings' },
  { strong: 'Direct contact:', text: 'call or WhatsApp, with no one in between' },
  { strong: 'Up to 10 photos', text: 'for each property' },
]

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

export default function ForBrokers() {
  return (
    <section className="section for-brokers-section" id="for-brokers">
      <div className="container">
        <div className="for-brokers-inner">
          {/* Content left */}
          <div className="fb-content reveal" data-anim="fade-right">
            <span className="section-badge section-badge-light">For Brokers</span>
            <h2>Grow Your Brokerage<br /><span className="text-accent-light">in Pune</span></h2>
            <p>Keep your properties in one place and reach other brokers who may have the right client.</p>
            <ul className="broker-benefits">
              {BENEFITS.map((b) => (
                <li key={b.strong}>
                  <div className="bb-icon"><CheckIcon /></div>
                  <div><strong>{b.strong}</strong> {b.text}</div>
                </li>
              ))}
            </ul>
            <a href="#download" className="btn btn-accent btn-lg" style={{ marginTop: '2rem' }}
              onClick={(e) => {
                e.preventDefault()
                const el = document.querySelector('#download')
                if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' })
              }}>
              Get the App
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><polyline points="9 18 15 12 9 6" /></svg>
            </a>
          </div>

          {/* Card right */}
          <div className="fb-visual reveal" data-anim="fade-left">
            <div className="broker-card">
              <div className="bc-name">My Listings, Pune</div>
              <div className="bc-divider" />
              <div className="bc-stats">
                <div className="bc-stat"><span className="bc-stat-num">2/10</span><span className="bc-stat-label">Rent</span></div>
                <div className="bc-stat"><span className="bc-stat-num">1/10</span><span className="bc-stat-label">Sale</span></div>
                <div className="bc-stat"><span className="bc-stat-num">3/20</span><span className="bc-stat-label">Total</span></div>
              </div>
              <div className="bc-divider" />
              <div className="bc-listings">
                {[
                  { dot: 'dot-green', name: '2 BHK Flat · Baner', cls: 'status-verified', label: '✓ Verified' },
                  { dot: 'dot-green', name: '3 BHK Flat · Wakad', cls: 'status-verified', label: '✓ Verified' },
                  { dot: 'dot-amber', name: '1 BHK Flat · Kothrud', cls: 'status-pending', label: '⏳ Under review' },
                ].map((item) => (
                  <div className="bc-listing-item" key={item.name}>
                    <span className={`bc-dot ${item.dot}`} />
                    <span className="bc-listing-name">{item.name}</span>
                    <span className={`bc-status ${item.cls}`}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="sample-note">Sample</p>
          </div>
        </div>
      </div>
    </section>
  )
}
