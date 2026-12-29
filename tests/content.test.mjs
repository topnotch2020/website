import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { after, test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const vite = await createServer({ cacheDir: 'node_modules/.vite-content-test', appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true }, ssr: { noExternal: ['react-router-dom', 'react-router'], resolve: { conditions: ['import', 'default'] } }, server: { middlewareMode: true, hmr: false, ws: false } })
after(() => vite.close())
const { default: App } = await vite.ssrLoadModule('/src/App.jsx')
const { mergeContent } = await vite.ssrLoadModule('/src/api/appContent.js')
const { StaticRouter } = await vite.ssrLoadModule('react-router-dom')

const render = (path) => renderToStaticMarkup(createElement(StaticRouter, { location: path }, createElement(App)))
const PAGES = ['/', '/privacy-policy', '/terms', '/delete-account', '/forgot-password', '/reset-password', '/reset-password?token=x']

test('no page brings back a claim that is not true', () => {
  const claims = [
    /\d[\d,]*\+ (listings|cities|brokers)/i, /thousands of brokers/i, /Trusted by/i, /★/, /Rajesh|Priya Sharma|Anil Mehta|Suresh/,
    /Mumbai|Bandra|Andheri|Worli|Bangalore|across India|across major cities/i, /India's/i, /seeker/i, /dream (home|apartment)/i,
    /verified brokers?\b/i, /every listing is reviewed/i, /unlimited/i, /one[- ]tap/i, /Cloudinary/i, /favorites/i, /Profile tab/i, /90 days/i,
  ]
  for (const [name, html] of [...PAGES.map((page) => [page, render(page)]), ['index.html', readFileSync('index.html', 'utf8')]]) {
    for (const claim of claims) assert.doesNotMatch(html, claim, name)
  }
})

test('store buttons without an address are not links', () => {
  const html = render('/')
  assert.equal(html.match(/Coming soon/g).length, 2)
  assert.doesNotMatch(html, /href="#"/)
})

test('an unknown address says so and links home', () => {
  const html = render('/nope')
  assert.match(html, /find that page/)
  assert.match(html, /href="\/"[^>]*>Go to the home page/)
})

test('a reset link without its code is called incomplete, not expired', () => {
  const html = render('/reset-password')
  assert.match(html, /This link is incomplete/)
  assert.doesNotMatch(html, /expired/i)
  assert.match(html, /href="\/forgot-password"/)
})

test('the full terms and privacy policy show without the server, with a date, a contact and links to each other', () => {
  const terms = render('/terms')
  const privacy = render('/privacy-policy')
  assert.equal(terms.match(/<h2>/g).length, 10)
  assert.equal(privacy.match(/<h2>/g).length, 11)
  for (const html of [terms, privacy]) {
    assert.match(html, /Effective date: \d+ \w+ \d{4}/)
    assert.match(html, /href="mailto:/)
  }
  assert.match(terms, /href="\/privacy-policy"/)
  assert.match(privacy, /href="\/terms"/)
  assert.match(render('/'), /href="\/terms"/)
})

test('text saved in the admin console is used, and a part the server does not send is filled in', () => {
  const saved = { privacyPolicy: { sections: [{ title: 'New', body: 'Words' }] } }
  assert.equal(mergeContent(saved).privacyPolicy.sections[0].title, 'New')
  assert.equal(mergeContent(saved).termsOfService.sections.length, 10)
  assert.equal(mergeContent(undefined).privacyPolicy.sections.length, 11)
})

test('only a real, switched-on phone number is offered for support', () => {
  assert.doesNotMatch(render('/'), /Call Support|href="tel:/)
  const phones = (value, enabled = true) =>
    mergeContent({ helpSupport: { channels: [{ type: 'phone', title: 'Call Support', value, enabled }] } }).helpSupport.channels.length
  assert.equal(phones('+91 98765 43210'), 0)
  assert.equal(phones('+91 91234 56780'), 1)
  assert.equal(phones('+91 91234 56780', false), 0)
})
