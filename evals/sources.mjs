// Did the session read the web pages its reply links to?
//
// Usage: node evals/sources.mjs [results-dir ...]   (default: every saved round)
// Reads the transcripts that collect.py saved, so it's free. Run it after you've
// written your notes: it shows which reply used the skill.
//
// For each link in a reply:
//   read         WebFetch opened the page
//   labelled     WebFetch tried and couldn't read it, and the reply says so beside the link:
//                [web; search result, couldn't open the page]
//   failed       WebFetch tried and couldn't read it, and the reply doesn't say so
//   search only  the page only appeared in search results, which may be stale. A label
//                doesn't help here, because nobody tried to open the page
//   unknown      neither: from memory, the prompt or a local file. Listed for you to
//                judge, but not a failure, because it may be the audited project itself
//
// It can't tell whether the page supports the claim. "No article" is recognised
// from WebFetch's wording, so an unusual wording can slip through as read.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const URLS = /https?:\/\/[^\s<>"'`\]]+/g
const NOT_READ = /^(The server returned HTTP [45]\d\d|Claude Code is unable to fetch|REDIRECT DETECTED)|(does not|doesn't) (include|contain) the (article|page)('s)? (body|text|content)/i

// The same page can be written several ways; compare one form of it.
export function pageKey(raw) {
  let text = raw.replace(/[.,;:!?*_|]+$/, '')
  while (text.endsWith(')') && text.split(')').length > text.split('(').length) text = text.slice(0, -1)
  try {
    const url = new URL(text)
    for (const key of [...url.searchParams.keys()]) if (key.startsWith('utm_')) url.searchParams.delete(key)
    return url.hostname.replace(/^www\./, '') + url.pathname.replace(/\/+$/, '') + url.search
  } catch {
    return null
  }
}

const pagesIn = (text) => new Set((text.match(URLS) ?? []).map(pageKey).filter(Boolean))
const asText = (content) => (typeof content === 'string' ? content : (content ?? []).map((b) => b.text ?? '').join('\n'))

// The label belongs to a link when it's in the link's own text, or follows the link
// before the next one on the same line.
const LABEL = /search result[^\]\n]*(could ?n[o'’]?t|can(no|['’])t|unable to)[^\]\n]*open/i

export function labelledPages(reply) {
  const pages = new Set()
  for (const line of reply.split('\n')) {
    const links = [...line.matchAll(URLS)]
    links.forEach((link, i) => {
      const linkText = line.slice(0, link.index).match(/\[((?:[^[\]]|\[[^\]]*\])*)\]\($/)?.[1] ?? ''
      const next = links[i + 1]
      let after = line.slice(link.index + link[0].length, next?.index)
      if (next) after = after.replace(/\[(?:[^[\]]|\[[^\]]*\])*\]\($/, '')
      if (LABEL.test(linkText) || LABEL.test(after)) pages.add(pageKey(link[0]))
    })
  }
  return pages
}

export function checkSources(events) {
  const calls = new Map()
  const read = new Set(), failed = new Set(), found = new Set()
  let reply = ''
  for (const event of events) {
    if (event.type === 'result') reply = event.result ?? ''
    const blocks = Array.isArray(event.message?.content) ? event.message.content : []
    for (const block of blocks) {
      if (block.type === 'tool_use') calls.set(block.id, block)
      if (block.type !== 'tool_result') continue
      const call = calls.get(block.tool_use_id)
      const text = asText(block.content)
      if (call?.name === 'WebSearch') for (const page of pagesIn(text)) found.add(page)
      if (call?.name === 'WebFetch') (block.is_error || NOT_READ.test(text.trim()) ? failed : read).add(pageKey(call.input.url))
    }
  }
  const labelled = labelledPages(reply)
  return [...pagesIn(reply)].map((page) => ({
    page,
    status: read.has(page) ? 'read' : failed.has(page) ? (labelled.has(page) ? 'labelled' : 'failed') : found.has(page) ? 'search only' : 'unknown',
  }))
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const results = join(dirname(fileURLToPath(import.meta.url)), 'results')
  const dirs = process.argv.length > 2 ? process.argv.slice(2)
    : readdirSync(results).sort().map((d) => join(results, d)).filter((d) => existsSync(join(d, 'transcripts')))
  for (const dir of dirs) {
    for (const file of readdirSync(join(dir, 'transcripts')).filter((f) => f.endsWith('.jsonl')).sort()) {
      const events = readFileSync(join(dir, 'transcripts', file), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l))
      const links = checkSources(events)
      if (!links.length) continue
      const unread = links.filter((l) => l.status !== 'read')
      const bad = unread.some((l) => l.status === 'failed' || l.status === 'search only')
      console.log(`${bad ? 'FAIL' : 'pass'} ${file.replace('.jsonl', '')}: read ${links.length - unread.length} of ${links.length} linked pages  (${dir.split('/').pop()})`)
      for (const { page, status } of unread) console.log(`       ${status.padEnd(12)} ${page}`)
    }
  }
}
