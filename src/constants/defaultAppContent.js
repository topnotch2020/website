import { PRIVACY_SECTIONS, TERMS_SECTIONS } from './legalContent.js'
import { buildMailto, SUPPORT_EMAIL } from './support.js'

export const DEFAULT_APP_CONTENT = {
  privacyPolicy: { sections: PRIVACY_SECTIONS },
  termsOfService: { sections: TERMS_SECTIONS },
  helpSupport: {
    introTitle: 'Need a hand?',
    introBody:
      'Reach support for account issues, listing problems, notification questions, or onboarding help.',
    channels: [
      {
        type: 'email',
        title: 'Email Support',
        subtitle: SUPPORT_EMAIL,
        value: SUPPORT_EMAIL,
        enabled: true,
      },
      {
        type: 'phone',
        title: 'Call Support',
        subtitle: '+91 98765 43210',
        value: '+919876543210',
        enabled: true,
      },
      {
        type: 'whatsapp',
        title: 'WhatsApp Support',
        subtitle: 'Chat with the support desk',
        value: '919876543210',
        enabled: true,
      },
    ],
  },
}

export function buildSupportUrl(channel) {
  const value = channel.value.trim()
  switch (channel.type) {
    case 'email':
      return buildMailto(value)
    case 'phone': {
      const digits = value.replace(/\D/g, '')
      return `tel:+${digits.replace(/^\+/, '')}`
    }
    case 'whatsapp': {
      const digits = value.replace(/\D/g, '')
      return `https://wa.me/${digits}`
    }
    default:
      return value
  }
}
