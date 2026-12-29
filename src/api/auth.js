import { postJson } from './client.js'

export function setPassword(token, password) {
  return postJson('/auth/set-password', { token, password })
}

export function forgotPassword(email) {
  return postJson('/auth/forgot-password', { email: email.trim().toLowerCase() })
}
