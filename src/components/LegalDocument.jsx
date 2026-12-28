import { useEffect, useState } from 'react'
import PageShell from './PageShell'
import { fetchAppContent } from '../api/appContent.js'
import { DEFAULT_APP_CONTENT } from '../constants/defaultAppContent.js'
import { SUPPORT_EMAIL, SUPPORT_MAILTO } from '../constants/support.js'

/** Shows the built-in text at once, then the text from the admin console if the server sends it. */
export default function LegalDocument({ contentKey, title, intro, effectiveDate, seeAlso }) {
  const builtIn = DEFAULT_APP_CONTENT[contentKey].sections
  const [sections, setSections] = useState(builtIn)

  useEffect(() => {
    let cancelled = false
    fetchAppContent(true).then((content) => {
      if (!cancelled) setSections(content[contentKey].sections)
    })
    return () => { cancelled = true }
  }, [contentKey])

  return (
    <PageShell mainClass="legal-main">
      <div className="container legal-container">
        <div className="legal-hero">
          <span className="section-badge">Legal</span>
          <h1>{title}</h1>
          <p>{intro}</p>
          {/* The date belongs to the built-in text. Text from the server carries its own. */}
          {sections === builtIn && <p>Effective date: {effectiveDate}</p>}
        </div>

        <div className="legal-sections">
          {sections.map((section) => (
            <article key={section.title} className="legal-section">
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </article>
          ))}
        </div>

        <p className="legal-updated">
          Questions? Email <a href={SUPPORT_MAILTO}>{SUPPORT_EMAIL}</a>. See also our {seeAlso}.
        </p>
      </div>
    </PageShell>
  )
}
