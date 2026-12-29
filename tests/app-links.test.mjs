// Run with: node --test "tests/*.test.mjs"
import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { createServer } from 'vite'

// Vite loads the file, because it reads import.meta.env. No port is opened.
const vite = await createServer({ appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false } })
after(() => vite.close())
const links = await vite.ssrLoadModule('/src/constants/appLinks.js')

test('app links carry their values safely', () => {
  assert.equal(links.buildAppDeepLink('set-password'), 'brokerloop://set-password')
  assert.equal(links.buildAppDeepLink('set-password', { token: 'a&b=c' }), 'brokerloop://set-password?token=a%26b%3Dc')
  assert.match(links.buildAndroidIntentLink('set-password', { token: 'x' }), /^intent:\/\/set-password\?token=x#Intent;scheme=brokerloop;package=.+;end$/)
})

test('a password needs 8 characters with a small letter, a capital and a number', () => {
  assert.ok(links.PASSWORD_REGEX.test('Abcdefg1'))
  for (const weak of ['Abcdef1', 'abcdefg1', 'ABCDEFG1', 'Abcdefgh']) assert.ok(!links.PASSWORD_REGEX.test(weak), weak)
})
