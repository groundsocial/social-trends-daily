// Rewrites the parts of README.md between the generated markers. Everything else in the
// README is hand-written and left alone.
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { compact } from './chart.mjs'

const REPO = 'shivanshmehendiratta/social-trends-daily'
const SITE = 'https://groundsocial.dev'
const md = (s) => String(s ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ').replaceAll('[', '\\[').replaceAll(']', '\\]')
const clip = (s, n) => (s.length > n ? `${s.slice(0, n - 1)}…` : s)

function table(doc, group, n = 10) {
  const g = doc.groups.find((x) => x.group === group)
  if (!g || !g.items.length) return null
  const hasMetric = g.items.some((i) => i.metric !== null)
  const head = hasMetric ? `| # | Title | ${g.metric_label} | days on list |\n|---:|---|---:|---:|` : `| # | Title | days on list |\n|---:|---|---:|`
  const rows = g.items.slice(0, n).map((i) => {
    const t = i.url ? `[${md(clip(i.title, 80))}](${i.url})` : md(clip(i.title, 80))
    return hasMetric ? `| ${i.rank} | ${t} | ${compact(i.metric)} | ${i.days_on_list ?? 1} |` : `| ${i.rank} | ${t} | ${i.days_on_list ?? 1} |`
  })
  return `**${md(g.label)}**${g.stale_since ? ' (stale: last fetch failed)' : ''}\n\n${head}\n${rows.join('\n')}\n`
}

export async function renderReadme(root, { index, docs }) {
  const file = join(root, 'README.md')
  const readme = await readFile(file, 'utf8')
  const by = Object.fromEntries(docs.map((d) => [d.id, d]))
  const date = index.date
  const badges = [
    `[![Update data](https://github.com/${REPO}/actions/workflows/update.yml/badge.svg)](https://github.com/${REPO}/actions/workflows/update.yml)`,
    `![Last updated](https://img.shields.io/badge/updated-${date.replaceAll('-', '--')}-2a78d6)`,
    `![Days collected](https://img.shields.io/badge/days%20collected-${Math.max(...docs.map((d) => d.days_collected ?? 0), 1)}-2a78d6)`,
    `[![Data: CC BY 4.0](https://img.shields.io/badge/data-CC%20BY%204.0-lightgrey)](LICENSE-DATA)`,
    `[![Code: MIT](https://img.shields.io/badge/code-MIT-lightgrey)](LICENSE)`,
    `[![Collected with Groundsocial](https://img.shields.io/badge/collected%20with-Groundsocial-0b0b0b)](${SITE}/?ref=social-trends-daily)`,
  ].join('\n')

  const datasets = [
    '| Dataset | What | Latest | History | Live page |',
    '|---|---|---|---|---|',
    ...docs.map(
      (d) =>
        `| **${md(d.title)}** | ${md(d.description)} | [JSON](data/latest/${d.id}.json) | [CSV](data/history/${d.id}.csv) | [groundsocial.dev${d.page ?? `/data/${d.id}`}](${SITE}${d.page ?? `/data/${d.id}`}) |`,
    ),
  ].join('\n')

  const snap = [
    `_Snapshot from ${date} (UTC). Full lists in [data/latest](data/latest)._`,
    '',
    '![Top Google searches, US](charts/google-trends-us.svg)',
    '',
    by['google-trends'] ? table(by['google-trends'], 'US') : null,
    '![GitHub trending today](charts/github-trending.svg)',
    '',
    by['github-trending'] ? table(by['github-trending'], 'all') : null,
    by['tiktok-trending'] ? table(by['tiktok-trending'], 'top-videos-us') : null,
    by['tiktok-trending'] ? table(by['tiktok-trending'], 'sounds') : null,
    '![YouTube trending music, US](charts/youtube-music-us.svg)',
    '',
    by['youtube-trending'] ? table(by['youtube-trending'], 'music') : null,
    by['apple-music-top-songs'] ? table(by['apple-music-top-songs'], 'us') : null,
    '![Hacker News front page](charts/hacker-news.svg)',
    '',
    by['hacker-news'] ? table(by['hacker-news'], 'top') : null,
    by['reddit-tech'] ? table(by['reddit-tech'], 'LocalLLaMA', 5) : null,
    by['reddit-tech'] ? table(by['reddit-tech'], 'programming', 5) : null,
    by['bluesky-trends'] ? table(by['bluesky-trends'], 'now') : null,
  ]
    .filter((s) => s !== null)
    .join('\n')

  const run = `Last run: ${index.updated_at}, ${index.feeds.length} datasets, ${index.credits_spent} API credits.`
  const replace = (text, name, body) =>
    text.replace(
      new RegExp(`(<!-- ${name}:start -->)[\\s\\S]*?(<!-- ${name}:end -->)`),
      `$1\n${body}\n$2`,
    )
  let out = replace(readme, 'badges', badges)
  out = replace(out, 'datasets', datasets)
  out = replace(out, 'snapshot', `${snap}\n\n${run}`)
  await writeFile(file, out)
}
