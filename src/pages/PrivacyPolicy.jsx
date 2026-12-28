import { Link } from 'react-router-dom'
import LegalDocument from '../components/LegalDocument'
import { PRIVACY_EFFECTIVE_DATE } from '../constants/legalContent.js'
import { usePageTitle } from '../hooks/usePageTitle.js'

export default function PrivacyPolicy() {
  usePageTitle('Privacy Policy')

  return (
    <LegalDocument
      contentKey="privacyPolicy"
      title="Privacy Policy"
      intro="How BrokerLoop collects, uses and protects your information."
      effectiveDate={PRIVACY_EFFECTIVE_DATE}
      seeAlso={<><Link to="/terms">Terms of Service</Link>, <Link to="/delete-account">Delete Account</Link> page and <Link to="/#faq">FAQ</Link></>}
    />
  )
}
