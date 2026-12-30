import { deliver } from './deliver.js'

const MAX_ATTEMPTS = 5

export function createQueue({ store, secret, send, baseDelay = 1000 }) {
  const jobs = []
  let running = false

  async function work(id) {
    const notification = store.find(id)
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
      try {
        store.update(id, await deliver(notification, secret, send), attempt)
        return
      } catch {
        store.update(id, 'failed', attempt)
        if (attempt < MAX_ATTEMPTS) await new Promise((r) => setTimeout(r, baseDelay * 2 ** (attempt - 1)))
      }
    }
  }

  async function run() {
    if (running) return
    running = true
    while (jobs.length) await work(jobs.shift())
    running = false
  }

  return {
    push(id) {
      jobs.push(id)
      return run()
    },
    get depth() {
      return jobs.length
    },
  }
}
