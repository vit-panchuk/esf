import { tenantFor } from './auth.js'

// Returns a handler that takes a plain request and gives back [status, body].
export function createApi({ store, queue, keys }) {
  return function handle({ method, url, headers, body }) {
    if (url === '/health') return [200, { ok: true }]
    if (url === '/metrics') return [200, { queue_depth: queue.depth }]

    const tenant = tenantFor(headers, keys)
    if (!tenant) return [401, { error: 'unknown API key' }]

    const [, root, id, action] = url.split('/')
    if (root !== 'notifications') return [404, { error: 'not found' }]

    if (method === 'POST' && !id) {
      let input
      try {
        input = JSON.parse(body)
        new URL(input.url)
      } catch {
        return [400, { error: 'send JSON with a url and an event' }]
      }
      const created = store.add(tenant, input.url, input.event ?? {})
      queue.push(created)
      return [202, { id: created }]
    }

    if (method === 'GET' && !id) return [200, store.list(tenant)]

    const notification = store.find(id)
    if (!notification) return [404, { error: 'not found' }]
    if (method === 'GET' && !action) return [200, notification]
    if (method === 'POST' && action === 'resend') {
      queue.push(id)
      return [202, { id }]
    }
    return [404, { error: 'not found' }]
  }
}
