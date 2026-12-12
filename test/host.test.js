import { test } from 'node:test'
import { strict as assert } from 'node:assert'
import { Readable } from 'node:stream'
import { mkdtemp, realpath, readdir, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { apply } from '../index.js'

test('only authenticated middleware requests for the matching workspace reach the file operation', async (t) => {
  const root = await realpath(await mkdtemp(join(tmpdir(), 'explorer-')))
  t.after(() => rm(root, { recursive: true, force: true }))
  const handlers = {}
  apply({
    on: (event, cb) => (handlers[event] = cb),
    workspaceRegistry: { list: () => [{ path: root, sessionIds: ['active'] }] },
  })
  async function request(input = {}, extra = {}) {
    const req = Object.assign(
      Readable.from([
        Buffer.from(
          JSON.stringify({
            root,
            action: 'file',
            path: 'hello',
            session: 'active',
            ...input,
          }),
        ),
      ]),
      {
        url: '/api/dsh-file-explorer',
        method: 'POST',
        socket: { remoteAddress: '127.0.0.1' },
        headers: {
          'sec-fetch-site': 'same-origin',
          'content-type': 'application/json',
        },
        ...extra,
      },
    )
    let status
    await handlers['connection/request'](
      req,
      {
        writeHead(code) {
          status = code
        },
        end() {},
      },
      () => {
        status = 'pass'
      },
    )
    return status
  }
  assert.equal(await request({}, { url: '/api' }), 'pass')
  assert.equal(await request({}, { method: 'GET' }), 403)
  assert.equal(await request({}, { headers: {} }), 403)
  assert.equal(
    await request({}, { socket: { remoteAddress: '192.0.2.5' } }),
    403,
  )
  assert.equal(await request({ session: 'other' }), 400)
  assert.equal(await request({ root: tmpdir() }), 400)
  assert.deepEqual(await readdir(root), [])
  assert.deepEqual(await Promise.all([request(), request()]), [200, 400])
})
