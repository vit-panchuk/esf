import assert from 'node:assert/strict'
import { test } from 'node:test'
import { sign } from '../src/deliver.js'
import { createQueue } from '../src/queue.js'
import { openStore } from '../src/store.js'

const setup = (send) => {
  const store = openStore(':memory:')
  return { store, queue: createQueue({ store, secret: 's', send, baseDelay: 1 }) }
}

test('delivers a signed notification', async () => {
  const sent = []
  const { store, queue } = setup(async (url, options) => (sent.push({ url, options }), { ok: true }))
  const id = store.add('acme', 'https://acme.test/hook', { status: 'out_for_delivery' })
  await queue.push(id)
  assert.equal(store.find(id).status, 'delivered')
  assert.equal(sent[0].options.headers['x-signature'], sign(sent[0].options.body, 's'))
})

test('retries when the merchant cannot be reached', async () => {
  let calls = 0
  const { store, queue } = setup(async () => {
    calls++
    if (calls < 3) throw new Error('connection refused')
    return { ok: true }
  })
  const id = store.add('acme', 'https://acme.test/hook', {})
  await queue.push(id)
  assert.equal(calls, 3)
  assert.equal(store.find(id).status, 'delivered')
})
