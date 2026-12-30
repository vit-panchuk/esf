import { createHmac } from 'node:crypto'

export function sign(body, secret) {
  return createHmac('sha256', secret).update(body).digest('hex')
}

export async function deliver(notification, secret, send = fetch) {
  const response = await send(notification.url, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-signature': sign(notification.payload, secret),
    },
    body: notification.payload,
    signal: AbortSignal.timeout(10_000),
  })
  return response.ok ? 'delivered' : 'rejected'
}
