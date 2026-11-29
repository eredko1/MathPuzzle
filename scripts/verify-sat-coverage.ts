// Does the SAT builder follow the published blueprint, and does every domain have enough distinct material?
import { buildSatTest, SAT_BLUEPRINT, percentileOf } from '../src/quiz/test'
import { satMath } from '../src/quiz/sat/math'
import { SAT_RW_BANK, SAT_RW_DOMAIN } from '../src/quiz/sat/rw'
for (const n of [10, 20]) {
  const tot: Record<string, number> = {}
  const bySec: Record<string, number> = { rw: 0, math: 0 }
  for (let i = 0; i < 300; i++) for (const it of buildSatTest(n, `cov${n}-${i}`)) { tot[`${it.section}:${it.domain}`] = (tot[`${it.section}:${it.domain}`] ?? 0) + 1; bySec[it.section]++ }
  console.log(`n=${n}`)
  for (const sec of ['rw', 'math'] as const) for (const [d, w] of SAT_BLUEPRINT[sec]) {
    const got = (tot[`${sec}:${d}`] ?? 0) / bySec[sec]
    console.log(`  ${sec.padEnd(4)} ${d.padEnd(34)} blueprint ${(w * 100).toFixed(0)}%  built ${(got * 100).toFixed(1)}%`)
  }
  if (tot['rw:Other'] || tot['math:Other']) console.log('  UNMAPPED topics present!')
}
const rw: Record<string, number> = {}
SAT_RW_BANK.forEach(b => (rw[SAT_RW_DOMAIN[b.t]] = (rw[SAT_RW_DOMAIN[b.t]] ?? 0) + 1))
console.log('RW bank items by domain:', rw)
const m: Record<string, number> = {}
satMath.forEach(g => (m[g.topic] = (m[g.topic] ?? 0) + 1))
console.log('math generators:', satMath.length)
console.log('percentile samples:', [600, 800, 1000, 1200, 1400, 1500, 1600].map(x => `${x}→${percentileOf(x, 1030, 210)}`).join('  '))
