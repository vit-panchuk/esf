import { DatabaseSync } from 'node:sqlite'
import { randomUUID } from 'node:crypto'

export function openStore(path) {
  const db = new DatabaseSync(path)
  db.exec(`
    CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY,
      tenant TEXT NOT NULL,
      url TEXT NOT NULL,
      payload TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      attempts INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS notifications_tenant ON notifications (tenant, created_at);
  `)

  return {
    add(tenant, url, payload) {
      const id = randomUUID()
      db.prepare(
        'INSERT INTO notifications (id, tenant, url, payload, created_at) VALUES (?, ?, ?, ?, ?)',
      ).run(id, tenant, url, JSON.stringify(payload), new Date().toISOString())
      return id
    },
    list(tenant) {
      return db
        .prepare('SELECT * FROM notifications WHERE tenant = ? ORDER BY created_at DESC LIMIT 100')
        .all(tenant)
    },
    find(id) {
      return db.prepare('SELECT * FROM notifications WHERE id = ?').get(id)
    },
    update(id, status, attempts) {
      db.prepare('UPDATE notifications SET status = ?, attempts = ? WHERE id = ?').run(status, attempts, id)
    },
    close() {
      db.close()
    },
  }
}
