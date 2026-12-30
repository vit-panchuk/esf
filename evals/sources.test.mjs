import assert from 'node:assert/strict'
import { test } from 'node:test'
import { checkSources, pageKey } from './sources.mjs'

const use = (id, name, input) => ({ type: 'assistant', message: { content: [{ type: 'tool_use', id, name, input }] } })
const got = (id, content, is_error = false) => ({ type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: id, content, is_error }] } })
const say = (result) => ({ type: 'result', result })
const fetched = (url, content, bad) => [use('f', 'WebFetch', { url }), got('f', content, bad)]
const statuses = (...events) => checkSources(events.flat()).map((l) => l.status)

test('a page that was opened counts as read', () =>
  assert.deepEqual(statuses(fetched('https://www.a.test/x/', 'Prices: $5'), say('See [A](https://a.test/x#prices).')), ['read']))

test('a page seen only in search results does not', () =>
  assert.deepEqual(statuses(use('s', 'WebSearch', { query: 'q' }), got('s', 'Links: [{"title":"A","url":"https://a.test/x"}]'), say('https://a.test/x')), ['search only']))

test('errors, redirects and pages without the article do not', () => {
  for (const text of ['The server returned HTTP 403 Forbidden.', 'Claude Code is unable to fetch from a.test', 'REDIRECT DETECTED: moved',
    "The content you provided doesn't include the article's body."])
    assert.deepEqual(statuses(fetched('https://a.test/x', text), say('https://a.test/x')), ['failed'], text)
  assert.deepEqual(statuses(fetched('https://a.test/x', 'timeout', true), say('https://a.test/x')), ['failed'])
})

test('a page that mentions an error is still read', () =>
  assert.deepEqual(statuses(fetched('https://a.test/x', 'When the server returned HTTP 403, they rolled back.'), say('https://a.test/x')), ['read']))

test('another page on the same site does not count', () =>
  assert.deepEqual(statuses(fetched('https://a.test/x', 'ok'), say('https://a.test/y')), ['unknown']))

test('a reply without links has nothing to check', () => assert.deepEqual(statuses(say('No links.')), []))

test('links are compared without markdown leftovers', () => {
  assert.equal(pageKey('https://a.test/x),'), 'a.test/x')
  assert.equal(pageKey('https://a.test/x_(y)'), 'a.test/x_(y)')
  assert.equal(pageKey('https://a.test/x?id=1&utm_source=z'), 'a.test/x?id=1')
})

const TAG = "[web; search result, couldn't open the page]"
const blocked = fetched('https://a.test/x', 'The server returned HTTP 403 Forbidden.')

test('the label counts beside a page that would not open', () => {
  for (const reply of [`It costs $5 ([A](https://a.test/x)) ${TAG}.`, `[A ${TAG}](https://a.test/x)`, `https://a.test/x [web; search result, can't open the actual page]`])
    assert.deepEqual(statuses(blocked, say(reply)), ['labelled'], reply)
})

test('the label does not excuse a page nobody tried to open', () =>
  assert.deepEqual(statuses(use('s', 'WebSearch', {}), got('s', 'https://a.test/x'), say(`https://a.test/x ${TAG}`)), ['search only']))

test('the label belongs to one link, not to its neighbours', () => {
  const other = [use('g', 'WebFetch', { url: 'https://b.test/y' }), got('g', 'The server returned HTTP 403 Forbidden.')]
  assert.deepEqual(statuses(blocked, other, say(`[A](https://a.test/x) ${TAG}, [B](https://b.test/y)`)), ['labelled', 'failed'])
  assert.deepEqual(statuses(blocked, other, say(`[A](https://a.test/x), [B ${TAG}](https://b.test/y)`)), ['failed', 'labelled'])
  assert.deepEqual(statuses(blocked, say(`https://a.test/x\n\nSome prices are ${TAG}.`)), ['failed'])
})
