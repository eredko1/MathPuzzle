// Renders every lesson figure into one HTML page (for visual review) and checks that each lesson has one.
import type { ReactElement } from "react"
import { renderToStaticMarkup } from 'react-dom/server'
import { writeFileSync } from 'node:fs'
import { FIGURES } from '../src/Figures'
import { LESSONS } from '../src/learn/lessons'

let missing = 0
const cards: string[] = []
for (const l of LESSONS) {
  const m = l.body.match(/@figure (\S+)/)
  const fig = m && FIGURES[m[1]]
  if (!fig) { missing++; console.log('NO FIGURE:', l.id); continue }
  cards.push(`<div class="card"><h3>${l.id}</h3><div class="fig">${renderToStaticMarkup(fig.el as ReactElement)}</div><p>${fig.caption}</p></div>`)
}
const css = `:root{--accent:#15803d;--sc:#1d4ed8;--muted:#667085;--panel:#fff;--bg:#f8f7f3}body{font-family:system-ui;background:#f8f7f3;color:#1a2230;margin:0;padding:12px;display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:12px}.card{background:#fff;border:1px solid #e6e2d8;border-radius:14px;padding:10px}h3{margin:0 0 6px;font-size:12px;color:#667085}.fig svg{width:100%;height:auto;display:block}p{font-size:12px;margin:6px 0 0;color:#444}`
writeFileSync(process.argv[2] ?? '/tmp/claude-0/gallery.html', `<!doctype html><meta charset=utf-8><style>${css}</style>${cards.join('')}`)
console.log(missing ? `${missing} lessons without a figure` : `All ${LESSONS.length} lessons have a figure`)
process.exit(missing ? 1 : 0)
