import { createServer } from 'node:http'
import { createApi } from './api.js'
import { loadConfig } from './config.js'
import { createQueue } from './queue.js'
import { openStore } from './store.js'

const MAX_BODY = 100_000

const config = loadConfig()
const store = openStore(config.dbPath)
const queue = createQueue({ store, secret: config.signingSecret })
const handle = createApi({ store, queue, keys: config.keys })

const server = createServer(async (req, res) => {
  const reply = (status, body) => {
    res.writeHead(status, { 'content-type': 'application/json' })
    res.end(JSON.stringify(body))
  }
  let body = ''
  for await (const chunk of req) {
    body += chunk
    if (body.length > MAX_BODY) return reply(413, { error: 'too large' })
  }
  reply(...handle({ method: req.method, url: req.url, headers: req.headers, body }))
})

server.listen(config.port, () => console.log(`parcel-notify listening on ${config.port}`))
