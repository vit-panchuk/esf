import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createApi } from '../src/api.js'
import { createQueue } from '../src/queue.js'
import { openStore } from '../src/store.js'

function setup() {
  const store = openStore(':memory:')
  const queue = createQueue({ store, secret: 's', send: async () => ({ ok: true }) })
  const handle = createApi({ store, queue, keys: new Map([['acme', 'key1'], ['birch', 'key2']]) })
  return (method, url, key, body = '') => handle({ method, url, headers: { 'x-api-key': key }, body })
}

test('rejects an unknown key', () => {
  assert.equal(setup()('GET', '/notifications', 'nope')[0], 401)
})

test('accepts a notification and lists it for its own tenant only', () => {
  const call = setup()
  const body = JSON.stringify({ url: 'https://acme.test/hook', event: { status: 'delivered' } })
  assert.equal(call('POST', '/notifications', 'key1', body)[0], 202)
  assert.equal(call('GET', '/notifications', 'key1')[1].length, 1)
  assert.equal(call('GET', '/notifications', 'key2')[1].length, 0)
})

test('rejects a notification without a url', () => {
  assert.equal(setup()('POST', '/notifications', 'key1', '{}')[0], 400)
})
