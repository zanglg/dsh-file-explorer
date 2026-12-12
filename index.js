import { readFileSync } from 'node:fs'
import { change } from './files.js'
export const inject = ['webServer', 'workspaceRegistry']
export function apply(ctx) {
  const css = readFileSync(new URL('src/panel.css', import.meta.url), 'utf8')
  ctx.on('webserver/index-inject', (rows) =>
    rows.push({ kind: 'style', text: css }),
  )
  let queue = Promise.resolve()
  // DSH admits the browser and checks the origin before this middleware.
  ctx.on('connection/request', async (req, res, next) => {
    if (req.url !== '/api/dsh-file-explorer') return next()
    const reply = (status, error) => {
      res.writeHead(status, { 'content-type': 'application/json' })
      res.end(JSON.stringify({ error }))
    }
    if (
      req.method !== 'POST' ||
      req.headers['content-type'] !== 'application/json' ||
      req.headers['sec-fetch-site'] !== 'same-origin' ||
      !['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(
        req.socket.remoteAddress,
      )
    )
      return reply(403, 'Local requests only')
    try {
      const chunks = []
      let size = 0
      for await (const chunk of req) {
        size += chunk.length
        if (size > 32768) return reply(413, 'Request too large')
        chunks.push(chunk)
      }
      const input = JSON.parse(Buffer.concat(chunks).toString())
      const job = queue.then(async () => {
        const workspace = ctx.workspaceRegistry
          .list()
          .find((w) => w.sessionIds.includes(input.session))
        if (!workspace || workspace.path !== input.root)
          throw Error('Session workspace unavailable')
        await change(workspace.path, input)
      })
      queue = job.catch(() => {})
      await job
      reply(200)
    } catch (error) {
      reply(400, error.code ?? error.message)
    }
  })
}
