export const SUPPORT_EMAIL = 'brokerloopapp@gmail.com'

export const buildMailto = (email, subject = 'BrokerLoop Support') =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}`

export const SUPPORT_MAILTO = buildMailto(SUPPORT_EMAIL)
