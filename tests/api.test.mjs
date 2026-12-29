import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { after, afterEach, test } from 'node:test'
import { createServer } from 'vite'

const vite = await createServer({ cacheDir: 'node_modules/.vite-api-test', appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false } })
after(() => vite.close())
const { postJson } = await vite.ssrLoadModule('/src/api/client.js')

const realFetch = globalThis.fetch
afterEach(() => { globalThis.fetch = realFetch })

const UNREACHABLE = /could not reach BrokerLoop.*try again/

test('a server that is off, broken or answers with a web page gives a clear message', async () => {
  const failures = [
    async () => { throw new TypeError('Failed to fetch') },
    async () => new Response('<h1>Service Suspended</h1>', { status: 503 }),
    async () => new Response('<h1>Hello</h1>', { status: 200 }),
    async () => Response.json({ message: 'E11000 stack trace' }, { status: 500 }),
  ]
  for (const fail of failures) {
    globalThis.fetch = fail
    await assert.rejects(postJson('/x', {}), UNREACHABLE)
  }
})

test("the server's own reason is shown when the request was refused", async () => {
  globalThis.fetch = async () => Response.json({ message: 'Too many tries. Try again in 5 minutes.' }, { status: 429 })
  await assert.rejects(postJson('/x', {}), /Too many tries/)
})

test('a good answer is returned', async () => {
  globalThis.fetch = async () => Response.json({ success: true })
  assert.deepEqual(await postJson('/x', {}), { success: true })
})

test('a build with a missing or wrong server address stops with a clear message', () => {
  const load = "import('./vite.config.js').then((m) => m.default({ command: 'build', mode: 'test-address' })).then(() => console.log('built'), (e) => console.log(e.message))"
  const run = (address) =>
    spawnSync(process.execPath, ['--input-type=module', '-e', load], {
      encoding: 'utf8',
      env: { ...process.env, VITE_API_BASE_URL: address },
    }).stdout

  assert.match(run(''), /VITE_API_BASE_URL is not set/)
  assert.match(run('api.example.com'), /must start with https/)
  assert.match(run('https://api.example.com/api/v1'), /without \/api\/v1/)
  assert.match(run('https://api.example.com'), /built/)
})
