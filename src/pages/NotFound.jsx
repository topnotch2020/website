import { Link } from 'react-router-dom'
import AuthPageLayout from '../components/AuthPageLayout'
import { usePageTitle } from '../hooks/usePageTitle.js'

export default function NotFound() {
  usePageTitle('Page not found')

  return (
    <AuthPageLayout
      badge="Not found"
      title="We can't find that page"
      subtitle="The address may be wrong, or the page may have moved."
    >
      <Link to="/" className="btn btn-primary auth-submit">
        Go to the home page
      </Link>
    </AuthPageLayout>
  )
}
