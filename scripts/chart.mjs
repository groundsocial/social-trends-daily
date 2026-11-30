// A ranked horizontal bar chart as a standalone SVG: one series, one hue, values labelled at
// the bar ends (a README image has no hover), its own light and dark surface.
const esc = (s) =>
  String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

export const compact = (n) => {
  if (n === null || n === undefined) return ''
  const a = Math.abs(n)
  if (a >= 1e9) return `${+(n / 1e9).toFixed(1)}B`
  if (a >= 1e6) return `${+(n / 1e6).toFixed(1)}M`
  if (a >= 1e3) return `${+(n / 1e3).toFixed(1)}K`
  return String(n)
}

const clip = (s, n) => (s.length > n ? `${s.slice(0, n - 1)}…` : s)

export function barChart({ title, unit, date, items }) {
  const W = 760
  const labelW = 300
  const barX = 16 + labelW + 12
  const barMax = W - barX - 70
  const rowH = 26
  const top = 64
  const H = top + items.length * rowH + 34
  const max = Math.max(...items.map((i) => i.metric ?? 0), 1)
  const rows = items
    .map((it, i) => {
      const y = top + i * rowH
      const w = Math.max(3, Math.round(((it.metric ?? 0) / max) * barMax))
      const label = clip(`${it.rank}. ${it.title}`, 44)
      return `<g><title>${esc(`${it.title}: ${(it.metric ?? 0).toLocaleString('en-US')} ${unit}`)}</title>
<text class="ink2" x="${16 + labelW}" y="${y + 13}" text-anchor="end" dominant-baseline="middle">${esc(label)}</text>
<path class="bar" d="M${barX},${y + 4} h${w - 4} a4,4 0 0 1 4,4 v10 a4,4 0 0 1 -4,4 h-${w - 4} z"/>
<text class="ink" x="${barX + w + 6}" y="${y + 13}" dominant-baseline="middle">${esc(compact(it.metric))}</text></g>`
    })
    .join('\n')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}">
<style>
.bg{fill:#fcfcfb}.bar{fill:#2a78d6}.ink{fill:#0b0b0b}.ink2{fill:#52514e}.axis{stroke:#d9d8d3}
text{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-size:12px}
.t{font-size:15px;font-weight:600}
@media (prefers-color-scheme:dark){.bg{fill:#1a1a19}.bar{fill:#3987e5}.ink{fill:#f0efec}.ink2{fill:#c3c2b7}.axis{stroke:#383835}}
</style>
<rect class="bg" width="${W}" height="${H}" rx="10"/>
<text class="ink t" x="16" y="28">${esc(title)}</text>
<text class="ink2" x="16" y="47">${esc(unit)} · ${esc(date)} · github.com/shivanshmehendiratta/social-trends-daily</text>
<line class="axis" x1="${barX}" x2="${barX}" y1="${top}" y2="${top + items.length * rowH}"/>
${rows}
<text class="ink2" x="16" y="${H - 12}">Collected with the Groundsocial API (groundsocial.dev)</text>
</svg>
`
}
