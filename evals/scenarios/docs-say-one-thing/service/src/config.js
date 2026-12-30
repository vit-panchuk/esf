export function loadConfig(env = process.env) {
  const keys = new Map()
  for (const pair of (env.API_KEYS ?? '').split(',').filter(Boolean)) {
    const [tenant, key] = pair.split(':')
    keys.set(tenant, key)
  }
  return {
    port: Number(env.PORT ?? 8080),
    dbPath: env.DB_PATH ?? 'notify.db',
    signingSecret: env.SIGNING_SECRET ?? 'dev-secret',
    keys,
  }
}
