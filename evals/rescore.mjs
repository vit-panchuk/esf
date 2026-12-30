// Run the free graders on replies you already have, without new sessions.
//
// Usage: node evals/rescore.mjs [results-dir ...]   (default: every saved round)
// Reads the transcripts that collect.py saved. Supports the grader options used
// here (regex on the reply, tool_used); stops on anything else. The eval runner
// stays the authority: this is for testing a grader before paying for a run.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const EVALS = dirname(fileURLToPath(import.meta.url))
const RESULTS = join(EVALS, 'results')

export function parseGrader(text) {
  const config = {}
  for (const line of text.split('---')[1].trim().split('\n')) {
    const [, key, raw] = line.match(/^(\w+):\s*(.*)$/)
    config[key] = raw.startsWith("'") ? raw.slice(1, -1).replaceAll("''", "'") : raw
  }
  const known = { regex: ['type', 'flags', 'pattern', 'arm'], tool_used: ['type', 'tool', 'input_match', 'arm'] }[config.type]
  const odd = Object.keys(config).filter((k) => !known?.includes(k))
  if (!known || odd.length) throw new Error(`rescore.mjs can't handle: ${config.type} ${odd}`)
  return config
}

export function grade(grader, { reply, calls }) {
  if (grader.type === 'regex') return new RegExp(grader.pattern, grader.flags ?? '').test(reply)
  const input = new RegExp(grader.input_match ?? '')
  return calls.some((c) => c.name === grader.tool && input.test(JSON.stringify(c.input)))
}

function readSession(file) {
  const events = readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l))
  const calls = events
    .filter((e) => e.type === 'assistant')
    .flatMap((e) => e.message.content.filter((b) => b.type === 'tool_use'))
  return { reply: events.find((e) => e.type === 'result')?.result ?? '', calls }
}

export function gradersFor(name) {
  const dir = join(EVALS, 'scenarios', name, 'graders')
  return readdirSync(dir).sort().map((f) => [f.replace(/\.md$/, ''), parseGrader(readFileSync(join(dir, f), 'utf8'))])
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dirs = process.argv.length > 2 ? process.argv.slice(2)
    : readdirSync(RESULTS).sort().map((d) => join(RESULTS, d)).filter((d) => existsSync(join(d, 'transcripts')))
  for (const dir of dirs) {
    console.log(`\n${dir}`)
    for (const f of readdirSync(join(dir, 'transcripts')).filter((f) => f.endsWith('.jsonl')).sort()) {
      const [, name, arm] = f.match(/^(.*)-(with|without)-\d+\.jsonl$/)
      if (!existsSync(join(EVALS, 'scenarios', name))) continue // a dropped scenario, or a loading check
      const session = readSession(join(dir, 'transcripts', f))
      const marks = gradersFor(name)
        .filter(([, g]) => arm === 'with' || (g.arm !== 'with-only' && g.tool !== 'Skill'))
        .map(([n, g]) => `${grade(g, session) ? 'pass' : 'FAIL'} ${n}`)
      console.log(`  ${f.replace('.jsonl', '').padEnd(30)} ${marks.join(' | ')}`)
    }
  }
}
