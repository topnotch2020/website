import { Link } from 'react-router-dom'
import LegalDocument from '../components/LegalDocument'
import { TERMS_EFFECTIVE_DATE } from '../constants/legalContent.js'
import { usePageTitle } from '../hooks/usePageTitle.js'

export default function TermsOfService() {
  usePageTitle('Terms of Service')

  return (
    <LegalDocument
      contentKey="termsOfService"
      title="Terms of Service"
      intro="The rules for using BrokerLoop."
      effectiveDate={TERMS_EFFECTIVE_DATE}
      seeAlso={<><Link to="/privacy-policy">Privacy Policy</Link> and <Link to="/#faq">FAQ</Link></>}
    />
  )
}
