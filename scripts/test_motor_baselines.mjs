// test_motor_baselines.mjs — motor-design-v2 卦象编码基线专项测试（v0.9.7）
//
// 覆盖：基线注册/隔离、阈值确实取自基线、离散台阶退化保护、样本集满熵、股票基线不受影响。
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { loadBaselines } from '../lib/yijing/baselines.mjs'
import { getBuiltinScript } from '../lib/yijing/checkpoints.mjs'
import { evaluate } from '../lib/yijing/reviewer.mjs'

let pass = 0
let fail = 0
const ok = (cond, msg) => {
  if (cond) { pass++; console.log('  ✓', msg) }
  else { fail++; console.log('  ✗', msg) }
}
const sec = (t) => console.log('\n== ' + t + ' ==')

// ── A. 文件与注册 ──
sec('A. 基线文件与注册')
const BASE_FILE = fileURLToPath(new URL('../lib/yijing/baselines-motor-v2.json', import.meta.url))
ok(existsSync(BASE_FILE), '基线文件 lib/yijing/baselines-motor-v2.json 存在')
const bl = loadBaselines('motor-design-v2')
ok(bl !== null, 'loadBaselines("motor-design-v2") 非 null')
ok(bl && bl.script_id === 'motor-design-v2', 'script_id 匹配（不匹配会被 loadBaselines 拒收）')
ok(bl && bl.sample_size >= 100, `样本量充足 n=${bl && bl.sample_size}`)
ok(bl && bl.source === 'synthetic', 'source 标注为 synthetic（诚实披露：非真实行业分布）')
ok(bl && bl.domains && Object.keys(bl.domains).length === 6, `卦①六域齐备（${bl && Object.keys(bl.domains).length}）`)
for (const dim of ['si', 'ci', 'xi']) {
  ok(bl && bl.groups && bl.groups[dim] && Object.keys(bl.groups[dim]).length === 6, `分组 ${dim} 六爻齐备`)
}

// ── B. 隔离性：股票基线不受影响 ──
sec('B. 剧本隔离（1296 与 384/股票 基线不混用）')
const blStock = loadBaselines('stock-trend-v2')
ok(blStock !== null && blStock.script_id === 'stock-trend-v2', 'stock-trend-v2 仍加载自身基线')
ok(blStock && blStock.sample_size !== bl.sample_size ? true : blStock.script_id !== bl.script_id, '两张基线互不覆盖')
ok(loadBaselines('motor-design') === null || loadBaselines('motor-design').script_id !== 'motor-design-v2',
  'legacy motor-design（384）不误取 v2 基线')

// ── C. 阈值确实取自基线（而非回落 0.5）──
sec('C. 阈值生效（解决 v0.9.7 实测的绝对 0.5 问题）')
const script = getBuiltinScript('motor-design-v2')
ok(!!script, 'motor-design-v2 已注册')
const probe = await evaluate('x', script, { inputs: { EM: 0.82, TH: 0.55, ME: 0.78, MT: 0.66, EC: 0.71, CM: 0.42 } })
const hx = (probe.quad_hexagram || probe.quad || {}).hexes || {}
ok(!!hx.hex_xi, '四卦产出正常')
const siTh = (hx.hex_si && hx.hex_si.groups || []).map((g) => g.threshold)
ok(siTh.length === 6 && siTh.every((t) => t !== 0.5), `卦②阈值已非绝对 0.5：[${siTh.map((t) => t.toFixed(3)).join(', ')}]`)
const blSiP50 = Object.values(bl.groups.si).map((v) => v.p50)
ok(siTh.every((t, i) => Math.abs(t - blSiP50[i]) < 1e-9), '卦②阈值逐位等于基线 p50')

// ── D. 离散台阶退化保护 ──
sec('D. 离散台阶退化保护（电机阳率为 k/N 离散值，与股票连续值不同）')
const degen = []
const degenDom = []
for (const dim of ['si', 'ci', 'xi']) {
  for (const [k, v] of Object.entries(bl.groups[dim])) {
    if (v.degenerate) degen.push({ dim, k, v })
  }
}
for (const [k, v] of Object.entries(bl.domains)) if (v.degenerate) degenDom.push({ k, v })
const degenAll = [...degen.map((d) => d.dim + '.' + d.k), ...degenDom.map((d) => 'di.' + d.k)]
ok(degenAll.length >= 1, `存在退化组并被保护：${degenAll.join(', ') || '(无)'}`)
ok(degen.every((d) => d.v.p50 > 0) && degenDom.every((d) => d.v.p50 > 0),
  '退化组 p50 已提至正值（若写 0 则 value>=0 恒真 → 该爻全阳，比绝对 0.5 更糟）')
ok(degen.every((d) => d.v.degenerate === 'zero-median') && degenDom.every((d) => d.v.degenerate === 'zero-median'),
  '退化组均标记 degenerate=zero-median（可审计）')
const frozenGroups = []
for (const dim of ['si', 'ci', 'xi']) {
  for (const [k, v] of Object.entries(bl.groups[dim])) if (v.frozen) frozenGroups.push(`${dim}.${k}`)
}
ok(frozenGroups.every((d) => {
  const [dim, k] = d.split('.')
  return bl.groups[dim][k].p50 === null
}), `冻结组 p50 置 null（恒阴约定）${frozenGroups.length ? '：' + frozenGroups.join(', ') : '（无冻结组）'}`)

// 方面梯度：xi 六阈值不得全同（全同 = 六方面判据同化 = 卦④坍缩回三卦）
const xiTh = Object.values(bl.groups.xi).map((v) => (v.frozen ? null : v.p50))
ok(new Set(xiTh.filter((v) => v != null)).size >= 4,
  `卦④六方面阈值互异（${new Set(xiTh.filter((v) => v != null)).size} 种不同值）— 方面梯度未坍缩：[${xiTh.map((v) => (v == null ? 'INF' : v.toFixed(3))).join(', ')}]`)
ok(xiTh.every((v) => v == null || (v > 0 && v < 1)), '卦④阈值均落在 (0,1) 开区间（未退化到 0 或 1）')

// ── E. 样本集满熵（正确验收口径：总体判阳比例 ≈50%，而非单个方案不全阳）──
sec('E. 样本集满熵（基线核心目标）')
function mulberry32(a) {
  return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
const rnd = mulberry32(2026102401)
const DOMS = ['EM', 'TH', 'ME', 'MT', 'EC', 'CM']
const N = 150
const cnt = {}; const yan = {}
// ⚠ 满熵必须在**与校准同分布**的样本上验收：基线按 uniform 校准，
//   若用 tiered（偏低）验证会测出「判阳率偏离 50%」——那是分布漂移，不是基线缺陷。
for (let i = 0; i < N; i++) {
  const inputs = {}
  for (const d of DOMS) inputs[d] = Math.min(0.99, Math.max(0.01, 0.05 + rnd() * 0.90))
  const r = await evaluate('x', script, { inputs })
  const hh = (r.quad_hexagram || r.quad || {}).hexes || {}
  for (const [dim, hk] of [['di', 'hex_di'], ['si', 'hex_si'], ['ci', 'hex_ci'], ['xi', 'hex_xi']]) {
    const h = hh[hk]; if (!h || !h.groups) continue
    for (const g of h.groups) {
      const key = dim + '.' + g.key
      cnt[key] = (cnt[key] || 0) + 1
      if (g.value != null && g.value >= g.threshold) yan[key] = (yan[key] || 0) + 1
    }
  }
}
const degenSet = new Set([...degen.map((d) => d.dim + '.' + d.k), ...degenDom.map((d) => 'di.' + d.k)])
const ratios = {}
for (const k of Object.keys(cnt)) ratios[k] = (yan[k] || 0) / cnt[k]
const normal = Object.entries(ratios).filter(([k]) => !degenSet.has(k))
const inBand = normal.filter(([, r]) => r >= 0.35 && r <= 0.65)
ok(inBand.length / normal.length >= 0.9,
  `非退化爻判阳比例落在 35%~65% 的占比 ${(inBand.length / normal.length * 100).toFixed(0)}%（${inBand.length}/${normal.length}）`)
const degenEntries = Object.entries(ratios).filter(([k]) => degenSet.has(k))
ok(degenEntries.every(([, r]) => r < 1.0),
  `退化爻未全阳（${degenEntries.map(([k, r]) => k + '=' + (r * 100).toFixed(0) + '%').join(' ')}）`)
const meanR = Object.values(ratios).reduce((a, b) => a + b, 0) / Object.values(ratios).length
ok(Math.abs(meanR - 0.5) < 0.15, `全体爻平均判阳率 ${(meanR * 100).toFixed(1)}%（目标 ≈50%）`)

// 分布漂移鲁棒性：换成偏低（tiered）分布，判阳率会偏离 50%，但**不得退化为 0% 或 100%**
const TIERED = [
  { w: 0.40, lo: 0.15, hi: 0.55 }, { w: 0.30, lo: 0.35, hi: 0.70 },
  { w: 0.20, lo: 0.55, hi: 0.85 }, { w: 0.10, lo: 0.70, hi: 0.97 },
]
const pickTier = () => { let r = rnd(); let acc = 0; for (const t of TIERED) { acc += t.w; if (r <= acc) return t } return TIERED[3] }
const cnt2 = {}; const yan2 = {}
for (let i = 0; i < 80; i++) {
  const tier = pickTier()
  const inputs = {}
  for (const d of DOMS) inputs[d] = Math.min(0.99, Math.max(0.01, tier.lo + rnd() * (tier.hi - tier.lo)))
  const r = await evaluate('x', script, { inputs })
  const hh = (r.quad_hexagram || r.quad || {}).hexes || {}
  for (const [dim, hk] of [['di', 'hex_di'], ['si', 'hex_si'], ['ci', 'hex_ci'], ['xi', 'hex_xi']]) {
    const h = hh[hk]; if (!h || !h.groups) continue
    for (const g of h.groups) {
      const key = dim + '.' + g.key
      cnt2[key] = (cnt2[key] || 0) + 1
      if (g.value != null && g.value >= g.threshold) yan2[key] = (yan2[key] || 0) + 1
    }
  }
}
const drift = Object.keys(cnt2).map((k) => (yan2[k] || 0) / cnt2[k])
ok(drift.every((r) => r > 0 && r < 1),
  `分布漂移下无爻退化为恒阳/恒阴（判阳率 ${Math.min(...drift).toFixed(2)}~${Math.max(...drift).toFixed(2)}）`)

// ── E2. 基线画像可审计（合成基线必须对用户可见）──
sec('E2. 基线画像透出（生产级可审计性）')
process.env.DAOYI_DIVINE_QUOTA_OFF = '1'
const { runYijingDivine } = await import('../tools/yijing/divine.mjs')
const out = await runYijingDivine({ matter: 'x', inputs: { EM: 0.82, TH: 0.55, ME: 0.78, MT: 0.66, EC: 0.71, CM: 0.42 } }, {})
const bm = out.quad_hexagram && out.quad_hexagram.baseline
ok(!!bm, '推演输出带 baseline 画像（compactQuad 此前丢弃 structure，用户无从归因）')
ok(bm && bm.present === true, '画像 present=true')
ok(bm && bm.synthetic === true, '画像标注 synthetic=true（合成基线对用户可见，防误读为真实行业分布）')
ok(bm && bm.source === 'synthetic', `画像 source=${bm && bm.source}`)
ok(bm && bm.sample_size === bl.sample_size, `画像样本量与基线一致 n=${bm && bm.sample_size}`)
ok(bm && typeof bm.distribution === 'string' && bm.distribution.length > 0, `画像声明分布假设：${bm && bm.distribution}`)

// ── F. 校准脚本可复现 ──
sec('F. 校准脚本存在性与可复现声明')
ok(existsSync(fileURLToPath(new URL('./calibrate_motor_baselines.mjs', import.meta.url))),
  '校准脚本 scripts/calibrate_motor_baselines.mjs 存在')
ok(bl.seed !== null && bl.seed !== undefined, `基线记录 seed=${bl.seed}（可复现）`)
ok(bl.meta && bl.meta.replace_hint && bl.meta.replace_hint.includes('--inputs'),
  'meta 留有真实样本替换入口（--inputs）')

console.log(`\n基线专项测试：${pass} 通过 / ${fail} 失败`)
process.exit(fail ? 1 : 0)
