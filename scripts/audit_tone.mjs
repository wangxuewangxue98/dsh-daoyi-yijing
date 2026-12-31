// tone 失真核查脚本（一次性审计，不进生产路径）
// 目的：核实「卦 tone 是否反映方案优劣」。tone 取自 hexagram-texts.mjs 的卦义固定表，
// 若它与阳爻数 / verdict / overall_score 无关，则说明 tone 是「卦义标签」而非「方案评价」。
import { evaluate } from '../lib/yijing/reviewer.mjs'
import { HEXAGRAM_TEXTS } from '../lib/yijing/hexagram-texts.mjs'
import { hexNameFromYaos } from '../lib/yijing/hexagram.mjs'
import asyncScript from '../lib/yijing/scripts/motor-design-async.mjs'
import pmsmScript from '../lib/yijing/scripts/motor-design-pmsm.mjs'

const DOMAINS = ['EM', 'TH', 'ME', 'MT', 'EC', 'CM']
const DIMS = ['di', 'si', 'ci', 'xi']

function mulberry32(seed) {
  let t = seed >>> 0
  return function () {
    t += 0x6d2b79f5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

// ---------- A. 静态：64 卦 tone 分布 + 与阳爻数的关系 ----------
function yangCountOfName(name) {
  // 由卦名反查阳爻数：遍历 64 种爻组合（初爻在下）
  const all = []
  for (let m = 0; m < 64; m++) {
    const yaos = []
    for (let i = 0; i < 6; i++) yaos.push((m >> i) & 1)
    all.push(yaos)
  }
  for (const yaos of all) {
    const n = hexNameFromYaos(yaos)
    if (n === name) return yaos.reduce((a, b) => a + b, 0)
  }
  return null
}

const TONE_ORDER = ['auspicious', 'neutral', 'ominous']
const names = Object.keys(HEXAGRAM_TEXTS)
const dist = { auspicious: 0, neutral: 0, ominous: 0 }
const byYang = {} // yang -> {a,n,o}
for (const n of names) {
  const t = HEXAGRAM_TEXTS[n].tone
  dist[t]++
  const y = yangCountOfName(n)
  if (y == null) continue
  byYang[y] = byYang[y] || { auspicious: 0, neutral: 0, ominous: 0 }
  byYang[y][t]++
}

console.log('=== A. 静态：64 卦 tone 分布 ===')
console.log(`卦总数 ${names.length}：auspicious=${dist.auspicious} neutral=${dist.neutral} ominous=${dist.ominous}`)
console.log('（auspicious 占比 %s%）', ((dist.auspicious / names.length) * 100).toFixed(1))
console.log('\n按阳爻数分组的 tone 分布（阳数=方案达标程度）:')
console.log('阳数 | 卦数 | auspicious | neutral | ominous | 平均吉度*')
let sy = 0
let st = 0
let syy = 0
let syt = 0
let nn = 0
for (let y = 0; y <= 6; y++) {
  const c = byYang[y] || { auspicious: 0, neutral: 0, ominous: 0 }
  const tot = c.auspicious + c.neutral + c.ominous
  const score = (c.auspicious * 1 + c.neutral * 0 + c.ominous * -1) / (tot || 1)
  console.log(
    `  ${y}  |  ${String(tot).padStart(2)}  |     ${c.auspicious}      |    ${c.neutral}    |    ${c.ominous}    | ${score.toFixed(3)}`
  )
  for (let k = 0; k < tot; k++) {
    const r = mulberry32(0)(() => 0)
  }
  // 相关：阳数 vs 吉度（每个卦一条记录）
  for (const n of names) {
    const yy = yangCountOfName(n)
    if (yy !== y) continue
    const g = TONE_ORDER.indexOf(HEXAGRAM_TEXTS[n].tone) // 0=aus 1=neu 2=omi
    const val = 1 - g // aus=1 neu=0 omi=-1
    sy += yy
    st += val
    syy += yy * yy
    syt += yy * val
    nn++
  }
}
const cov = syt / nn - (sy / nn) * (st / nn)
const vy = syy / nn - (sy / nn) ** 2
const vt = (() => {
  let s = 0
  for (const n of names) {
    const g = TONE_ORDER.indexOf(HEXAGRAM_TEXTS[n].tone)
    const val = 1 - g
    s += val * val
  }
  return s / nn - (st / nn) ** 2
})()
const rho = cov / Math.sqrt(vy * vt)
console.log(`\n阳爻数 vs 吉度(a=1,n=0,o=-1) 的 Pearson 相关 ρ = ${rho.toFixed(4)}`)
console.log('（ρ≈0 ⇒ tone 与「达标程度」完全脱钩；ρ<0 才符合「阳多则吉」的直觉）')

// ---------- B. 动态：实跑样本，看 tone 与 verdict / score ----------
console.log('\n=== B. 动态：实跑样本（每套 120 例，域级随机广播） ===')
const N = 120
const rows = []
for (const [type, script] of [['async', asyncScript], ['pmsm', pmsmScript]]) {
  const rng = mulberry32(type === 'async' ? 20261025 : 20261026)
  for (let i = 0; i < N; i++) {
    const V = DOMAINS.map(() => 0.25 + rng() * 0.7) // 0.25~0.95
    const inputs = {}
    DOMAINS.forEach((d, k) => { inputs[d] = V[k] })
    const r = await evaluate(`aud-${type}-${i}`, script, { inputs })
    const q = r.quad_hexagram && r.quad_hexagram.hexes
    if (!q) continue
    rows.push({
      type,
      verdict: r.verdict,
      score: r.overall_score ?? 0,
      hexes: DIMS.map((d) => q[`hex_${d}`]).filter(Boolean),
    })
  }
}

// tone 计数
const toneCount = { auspicious: 0, neutral: 0, ominous: 0 }
let toneSum = 0
let hexTotal = 0
for (const r of rows) {
  for (const h of r.hexes) {
    toneCount[h.tone] = (toneCount[h.tone] || 0) + 1
    hexTotal++
  }
}
console.log(`样本 ${rows.length} 例 / 卦 ${hexTotal} 个`)
console.log(`tone 分布：auspicious=${toneCount.auspicious}(${((toneCount.auspicious / hexTotal) * 100).toFixed(1)}%)` +
  ` neutral=${toneCount.neutral}(${((toneCount.neutral / hexTotal) * 100).toFixed(1)}%)` +
  ` ominous=${toneCount.ominous}(${((toneCount.ominous / hexTotal) * 100).toFixed(1)}%)`)

// 关键反例：卦①（域卦）全阴 / 低阳数，却 tone=auspicious
console.log('\n--- 关键反例核查：卦①（域卦）阳数 vs tone ---')
const byYangTone = {}
for (const r of rows) {
  const h = r.hexes[0]
  if (!h) continue
  byYangTone[h.yang] = byYangTone[h.yang] || { auspicious: 0, neutral: 0, ominous: 0, verdicts: {} }
  byYangTone[h.yang][h.tone]++
  byYangTone[h.yang].verdicts[r.verdict] = (byYangTone[h.yang].verdicts[r.verdict] || 0) + 1
}
for (const y of Object.keys(byYangTone).sort()) {
  const c = byYangTone[y]
  const tot = c.auspicious + c.neutral + c.ominous
  console.log(`阳${y}/6：n=${String(tot).padStart(3)}  aus=${c.auspicious} neu=${c.neutral} omi=${c.ominous}  verdict=${JSON.stringify(c.verdicts)}`)
}

// 最坏情形：全阴坤卦 + 不可行
const worst = rows.filter((r) => r.hexes[0] && r.hexes[0].yang === 0)
console.log(`\n卦① 全阴（坤为地）样本 ${worst.length} 例，其中 tone=auspicious 的有 ${worst.filter((r) => r.hexes[0].tone === 'auspicious').length} 例`)
if (worst.length) {
  const w = worst[0]
  console.log(`  例：卦①=${w.hexes[0].name} 阳0/6 tone=${w.hexes[0].tone} verdict=${w.verdict} score=${Number(w.score).toFixed(3)}`)
}

// score 与 tone 的单调性
console.log('\n--- overall_score 与 卦① tone 的关系 ---')
const byTone = { auspicious: [], neutral: [], ominous: [] }
for (const r of rows) {
  const h = r.hexes[0]
  if (!h) continue
  byTone[h.tone].push(r.score)
}
for (const t of TONE_ORDER) {
  const a = byTone[t]
  if (!a.length) { console.log(`${t}: 无样本`); continue }
  const avg = a.reduce((x, y) => x + y, 0) / a.length
  console.log(`${t.padEnd(11)}: n=${String(a.length).padStart(3)} 平均 overall_score=${avg.toFixed(3)}`)
}

// ---------- C. 消费点影响：tone 参与判定吗？ ----------
console.log('\n=== C. 消费点：tone 是否被用于 verdict ===')
console.log('grep 结论：tone 仅在 quad-hexagram.mjs:283（一致性计数）、quad-divergence.mjs（离群卦 toneFlip）、divine.mjs 紧凑输出、报告文本中使用。')
console.log('verdict 由 aggregator.mjs 独立加权聚合产出，不读 tone ⇒ tone 不影响可行性判定，只影响「解读/措辞/离群提示」。')
