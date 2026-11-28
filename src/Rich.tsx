import katex from 'katex'
import 'katex/dist/katex.min.css'
import { memo, useMemo } from 'react'
import { tokenize } from './quiz/rich'

const cache = new Map<string, string>()
function renderMath(src: string, display = false): string {
  const key = (display ? 'D' : 'I') + src
  let html = cache.get(key)
  if (html === undefined) {
    try {
      html = katex.renderToString(src, { throwOnError: false, strict: 'ignore', displayMode: display })
    } catch {
      html = src.replace(/</g, '&lt;')
    }
    if (cache.size > 800) cache.clear()
    cache.set(key, html)
  }
  return html
}

/** **bold** and *italic* inside a plain-text run (lesson bodies only). */
function inline(text: string, key: string) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return <strong key={`${key}b${i}`}>{part.slice(2, -2)}</strong>
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return <em key={`${key}i${i}`}>{part.slice(1, -1)}</em>
    return part
  })
}

/** Renders text with $math$, `code`, ```code blocks``` and newlines. */
export default memo(function Rich({ text, className, display = false, md = false }: { text: string; className?: string; display?: boolean; md?: boolean }) {
  const nodes = useMemo(
    () =>
      tokenize(text).map((t, i) => {
        if (t.k === 'math') return <span key={i} className="m" dangerouslySetInnerHTML={{ __html: renderMath(t.s, display) }} />
        if (t.k === 'code') return <code key={i}>{t.s}</code>
        if (t.k === 'block')
          return (
            <pre key={i} className="codeblock">
              <code>{t.s}</code>
            </pre>
          )
        return t.s.split('\n').flatMap((line, j, arr) => {
          const parts = md ? inline(line, `${i}-${j}`) : [line]
          return j < arr.length - 1 ? [...parts, <br key={`${i}-${j}`} />] : parts
        })
      }),
    [text, display, md],
  )
  return <span className={className}>{nodes}</span>
})
