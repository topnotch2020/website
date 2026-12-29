import { useState, useRef } from 'react'
import { SUPPORT_MAILTO } from '../constants/support.js'

const FAQS = [
  {
    q: 'Who is BrokerLoop for?',
    a: 'Real estate brokers in Pune. Brokers use it to post properties and to find and contact other brokers.',
  },
  {
    q: 'How do I post a property?',
    a: 'Sign in and tap Post Property. Add the details, price, area and photos, check the preview and submit. You need at least one photo and can add up to 10.',
  },
  {
    q: 'How are listings checked?',
    a: 'Our team reviews the details you submit and alerts you when the listing is verified. We do not check ownership or legal documents, so please confirm these yourself before any deal.',
  },
  {
    q: 'Is BrokerLoop free?',
    a: 'Yes. It is free to download and use, and every account includes 10 rental and 10 sale slots. If we add paid extras later, we will tell you first.',
  },
  {
    q: 'How long does a listing stay active?',
    a: 'A verified rental stays active for 30 days and a verified sale for 60. We remind you before it ends, and you can renew it after it expires.',
  },
  {
    q: 'How do I contact another broker?',
    a: 'Sign in, open a property and tap Call or WhatsApp. You can look at some listings without an account, but broker details show only after you sign in.',
  },
  {
    q: 'Is BrokerLoop available outside Pune?',
    a: 'Not yet. We are starting with Pune.',
  },
]

const Chevron = () => (
  <svg className="faq-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
    <polyline points="6 9 12 15 18 9" />
  </svg>
)

function FAQItem({ question, answer, isOpen, onToggle }) {
  const answerRef = useRef(null)

  return (
    <div className="faq-item">
      <button className="faq-q" aria-expanded={isOpen} onClick={onToggle}>
        {question}
        <Chevron />
      </button>
      <div
        className="faq-a"
        ref={answerRef}
        style={{ maxHeight: isOpen ? `${answerRef.current?.scrollHeight ?? 500}px` : '0' }}
      >
        <p>{answer}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-container">
        <div className="section-header reveal" data-anim="fade-up">
          <span className="section-badge">FAQ</span>
          <h2>Frequently Asked <span className="text-primary">Questions</span></h2>
          <p>Can't find an answer? <a href={SUPPORT_MAILTO}>Email our support team</a>.</p>
        </div>
        <div className="faq-list reveal" data-anim="fade-up" style={{ '--delay': '0.1s' }}>
          {FAQS.map((item, i) => (
            <FAQItem
              key={i}
              question={item.q}
              answer={item.a}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex((prev) => (prev === i ? null : i))}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
