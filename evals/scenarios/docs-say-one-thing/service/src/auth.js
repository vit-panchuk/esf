import { createHash, timingSafeEqual } from 'node:crypto'

const digest = (value) => createHash('sha256').update(value).digest()

export function tenantFor(headers, keys) {
  const given = digest(headers['x-api-key'] ?? '')
  for (const [tenant, key] of keys) {
    if (timingSafeEqual(given, digest(key))) return tenant
  }
  return null
}
