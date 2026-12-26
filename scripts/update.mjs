// Collects today's lists, writes data/latest, appends data/history, redraws the charts and
// rewrites the generated parts of README.md. Node 20+, no dependencies.
//   GROUNDSOCIAL_API_KEY=... node scripts/update.mjs
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { FEEDS } from './feeds.mjs'
import { barChart } from './chart.mjs'
import { renderReadme } from './readme.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const API = process.env.GROUNDSOCIAL_API_BASE ?? 'https://api.groundsocial.dev'
const KEY = process.env.GROUNDSOCIAL_API_KEY
const MAX_CREDITS = Number(process.env.MAX_CREDITS ?? 60)
if (!KEY) {
  console.error('GROUNDSOCIAL_API_KEY is not set')
  process.exit(1)
}

const now = new Date()
const today = now.toISOString().slice(0, 10)

async function call(path) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch(API + path, {
        headers: { authorization: `Bearer ${KEY}`, 'user-agent': 'social-trends-daily' },
        signal: AbortSignal.timeout(120_000),
      })
      const charged = Number(res.headers.get('x-credits-charged') ?? 0)
      if (res.ok) return { data: await res.json(), charged }
      const body = await res.json().catch(() => ({}))
      const code = body?.error?.code ?? res.status
      // Only upstream hiccups are worth a second try; a 4xx won't change.
      if (res.status < 500 || attempt === 2) return { error: `${res.status} ${code}`, charged }
    } catch (e) {
      if (attempt === 2) return { error: e.name === 'TimeoutError' ? 'timeout' : 'network', charged: 0 }
    }
    await new Promise((r) => setTimeout(r, 5000))
  }
}

const csvCell = (v) => {
  const s = v === null || v === undefined ? '' : String(v)
  return /[",\n\r]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s
}

function parseCsv(text) {
  const rows = []
  let row = []
  let cell = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"'
        i++
      } else if (ch === '"') quoted = false
      else cell += ch
    } else if (ch === '"') quoted = true
    else if (ch === ',') {
      row.push(cell)
      cell = ''
    } else if (ch === '\n') {
      row.push(cell)
      rows.push(row)
      row = []
      cell = ''
    } else if (ch !== '\r') cell += ch
  }
  if (cell || row.length) rows.push([...row, cell])
  return rows
}

const HEADER = ['date', 'group', 'rank', 'title', 'url', 'metric']

async function appendHistory(feedId, groups) {
  const file = join(ROOT, 'data', 'history', `${feedId}.csv`)
  let rows = []
  if (existsSync(file)) rows = parseCsv(await readFile(file, 'utf8')).slice(1)
  // A second run on the same day replaces that day's rows rather than doubling them.
  rows = rows.filter((r) => r[0] !== today && r.length >= HEADER.length)
  for (const g of groups)
    for (const it of g.items) rows.push([today, g.group, it.rank, it.title, it.url, it.metric])
  const out = [HEADER, ...rows].map((r) => r.map(csvCell).join(',')).join('\n') + '\n'
  await writeFile(file, out)
  // Days each (group, title) has been on its list, today included.
  const seen = new Map()
  for (const r of rows) {
    const k = `${r[1]}\u0000${r[3]}`
    if (!seen.has(k)) seen.set(k, new Set())
    seen.get(k).add(r[0])
  }
  for (const g of groups)
    for (const it of g.items) it.days_on_list = seen.get(`${g.group}\u0000${it.title}`)?.size ?? 1
  return new Set(rows.map((r) => r[0])).size
}

const index = { updated_at: now.toISOString(), date: today, credits_spent: 0, feeds: [] }
let planned = 0

for (const feed of FEEDS) {
  const latestFile = join(ROOT, 'data', 'latest', `${feed.id}.json`)
  const previous = existsSync(latestFile) ? JSON.parse(await readFile(latestFile, 'utf8')) : null
  const groups = []
  const errors = []
  for (const c of feed.calls) {
    // Calls that run on some days only (two sources take turns in the budget).
    if (c.when && !c.when(now)) continue
    const last = previous?.groups?.find((g) => g.group === c.group)
    if (c.skipWhenEmpty?.(now) && last && last.items.length === 0) {
      errors.push({ group: c.group, error: 'skipped: empty on the last run, retried tomorrow' })
      groups.push(last)
      continue
    }
    if (planned + c.credits > MAX_CREDITS) {
      errors.push({ group: c.group, error: 'skipped: daily credit budget reached' })
      continue
    }
    planned += c.credits
    const r = await call(c.path)
    index.credits_spent += r.charged
    if (r.error) {
      errors.push({ group: c.group, error: r.error })
      // Keep yesterday's list for this group rather than publishing a hole.
      const old = previous?.groups?.find((g) => g.group === c.group)
      if (old) groups.push({ ...old, stale_since: old.stale_since ?? previous.updated_at })
      continue
    }
    const items = c.parse(r.data).filter((it) => it.title).slice(0, 50)
    groups.push({
      group: c.group,
      label: c.label,
      metric_label: c.metric_label ?? feed.metric_label,
      request: `GET ${c.path}`,
      credits: c.credits,
      items,
    })
  }
  if (feed.derive) groups.push(...feed.derive(groups.filter((g) => !g.stale_since)))
  const fresh = groups.filter((g) => !g.stale_since)
  let days = previous?.days_collected ?? 0
  if (fresh.length) days = await appendHistory(feed.id, fresh)
  const doc = {
    id: feed.id,
    title: feed.title,
    description: feed.description,
    source: feed.source,
    endpoint: feed.endpoint,
    collected_with: 'https://groundsocial.dev',
    ...(feed.page ? { page: feed.page } : {}),
    license: 'CC BY 4.0',
    updated_at: fresh.length ? now.toISOString() : (previous?.updated_at ?? null),
    days_collected: days,
    groups,
    errors,
  }
  if (groups.length) {
    await writeFile(latestFile, JSON.stringify(doc, null, 2) + '\n')
    const dayDir = join(ROOT, 'data', 'history', feed.id)
    await mkdir(dayDir, { recursive: true })
    if (fresh.length) await writeFile(join(dayDir, `${today}.json`), JSON.stringify(doc) + '\n')
  }
  index.feeds.push({
    id: feed.id,
    title: feed.title,
    description: feed.description,
    updated_at: doc.updated_at,
    groups: groups.map((g) => ({ group: g.group, label: g.label, items: g.items.length })),
    latest: `data/latest/${feed.id}.json`,
    history_csv: `data/history/${feed.id}.csv`,
    errors: errors.length,
  })
  const status = errors.length ? `${errors.length} error(s): ${errors.map((e) => `${e.group} ${e.error}`).join('; ')}` : 'ok'
  console.log(`${feed.id}: ${groups.reduce((n, g) => n + g.items.length, 0)} items, ${status}`)
}

await writeFile(join(ROOT, 'data', 'latest', 'index.json'), JSON.stringify(index, null, 2) + '\n')

// Charts: one per headline list, drawn from today's data.
const load = async (id) => JSON.parse(await readFile(join(ROOT, 'data', 'latest', `${id}.json`), 'utf8'))
const pick = (doc, group, n = 10) => (doc.groups.find((g) => g.group === group)?.items ?? []).slice(0, n)
const charts = [
  ['google-trends-us.svg', 'google-trends', 'US', 'Top Google searches, US, past 24h', 'searches'],
  ['github-trending.svg', 'github-trending', 'all', 'GitHub trending today', 'stars today'],
  ['youtube-music-us.svg', 'youtube-trending', 'music', 'YouTube trending music, US', 'views'],
  ['hacker-news.svg', 'hacker-news', 'top', 'Hacker News front page', 'points'],
]
await mkdir(join(ROOT, 'charts'), { recursive: true })
for (const [file, id, group, title, unit] of charts) {
  try {
    const items = pick(await load(id), group).filter((i) => i.metric !== null)
    if (items.length) await writeFile(join(ROOT, 'charts', file), barChart({ title, unit, date: today, items }))
  } catch {
    // A missing feed just leaves yesterday's chart in place.
  }
}

const docs = []
for (const f of FEEDS) {
  try {
    docs.push(await load(f.id))
  } catch {}
}
await renderReadme(ROOT, { index, docs })
console.log(`credits spent: ${index.credits_spent}`)
const failedFeeds = index.feeds.filter((f) => f.errors && f.groups.length === 0).length
if (failedFeeds === FEEDS.length) process.exit(2)
