export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '')

// A free ngrok address answers a browser with a warning page unless this header is sent.
export const SERVER_HEADERS = API_BASE_URL.includes('ngrok') ? { 'ngrok-skip-browser-warning': 'true' } : {}

const UNREACHABLE = 'We could not reach BrokerLoop. Check your connection and try again in a few minutes.'

/** Sends a form to the server. Any failure throws an Error whose message can be shown as it is. */
export async function postJson(path, body) {
  let response
  try {
    response = await fetch(`${API_BASE_URL}/api/v1${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...SERVER_HEADERS },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(20000),
    })
  } catch {
    throw new Error(UNREACHABLE)
  }

  // A server that is switched off can still answer, with a web page instead of data.
  const data = await response.json().catch(() => null)
  if (!data || response.status >= 500) throw new Error(UNREACHABLE)
  if (!response.ok) throw Object.assign(new Error(data.message || UNREACHABLE), { status: response.status })
  return data
}
