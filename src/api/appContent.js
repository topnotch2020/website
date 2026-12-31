import { DEFAULT_APP_CONTENT } from '../constants/defaultAppContent.js'
import { API_BASE_URL, SERVER_HEADERS } from './client.js'

// A made-up number that older saved content can still hold. It is nobody at BrokerLoop, so it is never shown.
const SAMPLE_NUMBER = '9876543210'
const isUsable = (channel) =>
  channel.enabled && !(channel.type !== 'email' && channel.value.replace(/\D/g, '').endsWith(SAMPLE_NUMBER))

let cachedContent = null

/** Uses each part the server sends, and the built-in text for any part it does not. */
export function mergeContent(payload) {
  const document = (key) => (payload?.[key]?.sections?.length ? payload[key] : DEFAULT_APP_CONTENT[key])
  const helpSupport = payload?.helpSupport?.channels?.length ? payload.helpSupport : DEFAULT_APP_CONTENT.helpSupport
  return {
    privacyPolicy: document('privacyPolicy'),
    termsOfService: document('termsOfService'),
    helpSupport: { ...helpSupport, channels: helpSupport.channels.filter(isUsable) },
  }
}

export async function fetchAppContent(force = false) {
  if (cachedContent && !force) return cachedContent
  if (!API_BASE_URL) return DEFAULT_APP_CONTENT

  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/meta/app-content`, { headers: SERVER_HEADERS })
    if (!response.ok) throw new Error('Failed to fetch app content')
    cachedContent = mergeContent((await response.json())?.data)
    return cachedContent
  } catch (error) {
    console.warn('Using default app content:', error)
    return DEFAULT_APP_CONTENT
  }
}
