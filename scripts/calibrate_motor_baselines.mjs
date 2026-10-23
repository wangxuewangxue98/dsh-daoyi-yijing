// calibrate_motor_baselines.mjs — motor-design-v2（1296 四连卦）卦象编码基线校准（v0.9.7）
//
// 目的（与 calibrate_stock_baselines.mjs 同构）：
//   生成 lib/yijing/baselines-motor-v2.json —— 各域/各分组阳率的总体分位（p25/p50/p75），
//   让**单个方案**调用也能用「相对参照系偏强/偏弱」定爻（≈50/50 满熵），
//   破解 v0.9.7 实测暴露的「卦②③恒阳（乾为天）、短板被跨域平均掩盖」。
//
// ⚠ 诚实披露（与股票基线的本质差异）：
//   股票基线来自 **400 只真实标的行情**（客观数据）；
//   电机侧**目前没有真实方案样本集**，本基线基于**合成样本**（设计空间分层采样）。
//   ⇒ 语义是「相对合成参照系偏强/偏弱」，非「相对行业真实分布」。
//   ⇒ 分位阈值只保证**满熵**（约 50% 样本判阳），不保证参照系本身无偏。
//   ⇒ 一旦积累真实方案样本，用 `--inputs <file>` 直接替换重算即可（接口已留）。
//
// 用法：
//   node scripts/calibrate_motor_baselines.mjs [--n 400] [--seed 20261024] [--dist tiered|uniform]
//   node scripts/calibrate_motor_baselines.mjs --n 1000 --out lib/yijing/baselines-motor-v2.json
//   node scripts/calibrate_motor_baselines.mjs --inputs samples.json   # 真实样本替换（待积累）
import { writeFileSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { getBuiltinScript } from '../lib/yijing/checkpoints.mjs'
import { evaluate } from '../lib/yijing/reviewer.mjs'

const SCRIPT_ID = 'motor-design-v2'
const DOMAIN_CODES = ['EM', 'TH', 'ME', 'MT', 'EC', 'CM']

// ── 参数 ──
const argOf = (name, dflt) => {
  const i = process.argv.indexOf(`--${name}`)
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : dflt
}
const N_TARGET = Number(argOf('n', 400))
const SEED = Number(argOf('seed', 20261024))
// 默认 uniform：最大熵先验，不假设送评方案的成熟度构成 —— 最中性、最可辩护。
// 实测对比：tiered（40% 概念稿低分区）会把 xi 三方面压到中位 0 → 退化保护把阈值拉到 0.069，
// 比绝对 0.5 更宽松，反而抹平卦④的方面梯度；uniform 无此问题（xi 阈值 0.514→0.208 单调带反弹）。
const DIST = argOf('dist', 'uniform') // uniform（默认）| tiered=分层成熟度
const INPUTS_FILE = argOf('inputs', '')
const OUT_FILE = argOf('out', fileURLToPath(new URL('../lib/yijing/baselines-motor-v2.json', import.meta.url)))

// ── 可复现伪随机（mulberry32）──
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const rnd = mulberry32(SEED)

// ── 合成样本分布 ──
// tiered：按方案成熟度分层（送评方案并非均匀落在 0~1，概念稿居多、优化稿稀少）
const TIERED = [
  { w: 0.40, lo: 0.15, hi: 0.55, name: '概念' },
  { w: 0.30, lo: 0.35, hi: 0.70, name: '初稿' },
  { w: 0.20, lo: 0.55, hi: 0.85, name: '定型' },
  { w: 0.10, lo: 0.70, hi: 0.97, name: '优化' },
]
function pickTier() {
  let r = rnd(); let acc = 0
  for (const t of TIERED) { acc += t.w; if (r <= acc) return t }
  return TIERED[TIERED.length - 1]
}
const clamp01 = (v) => Math.min(0.99, Math.max(0.01, v))

function syntheticSample() {
  const inputs = {}
  if (DIST === 'uniform') {
    for (const d of DOMAIN_CODES) inputs[d] = clamp01(0.05 + rnd() * 0.90)
    return { inputs, stratum: 'uniform' }
  }
  const tier = pickTier()
  for (const d of DOMAIN_CODES) inputs[d] = clamp01(tier.lo + rnd() * (tier.hi - tier.lo))
  return { inputs, stratum: tier.name }
}

// ── 分位数（与股票校准严格一致：线性插值 + 全精度）──
function percentile(sorted, p) {
  if (!sorted.length) return null
  const idx = (sorted.length - 1) * p
  const lo = Math.floor(idx)
  const hi = Math.ceil(idx)
  if (lo === hi) return sorted[lo]
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo)
}
// ⚠ 分位必须全精度：四舍五入会抬高阈值，恰好等于中位数的样本在 v>=th 判定中反被判阴
const fmt = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null)

/**
 * 退化保护（本脚本相对股票校准的新增逻辑）。
 *
 * 电机侧阳率是**离散台阶** k/N（域内 36 格 → 取值 0, 1/36, 2/36 …），与股票的连续值不同：
 *   · distinct <= 1  → 组内无分化，对齐股票约定 frozen = 恒阴（Infinity）
 *   · p50 == 0 但 distinct > 1 → **新退化形态**：超过半数样本该组完全为 0。
 *     若直接写阈值 0，引擎判据是 `value >= threshold`，则 value=0 也判阳 ⇒ 该爻**全阳**，
 *     反而制造出比绝对 0.5 更严重的坍缩（股票侧因值连续从未暴露此问题）。
 *     ⇒ 阈值提升为「最小正观测值」，使 0 判阴、非零判阳，判阳比例回到接近半数。
 */
function degenerateGuard(vals) {
  const distinct = new Set(vals).size
  if (distinct <= 1) return { frozen: true, note: 'distinct<=1 → 恒阴' }
  const p50 = percentile(vals, 0.5)
  if (p50 > 0) return { frozen: false, p50 }
  const minPos = vals.find((v) => v > 0)
  if (minPos == null) return { frozen: true, note: '全零 → 恒阴' }
  return {
    frozen: false,
    p50: minPos,
    degenerate: 'zero-median',
    note: `中位为 0，阈值提至最小正值 ${minPos.toFixed(6)}（防 >=0 全阳）`,
  }
}

// ── 主流程 ──
console.log(`[1/4] 加载剧本 ${SCRIPT_ID} …`)
const script = getBuiltinScript(SCRIPT_ID)
if (!script) { console.error(`剧本 ${SCRIPT_ID} 未注册`); process.exit(1) }
const totalCp = script.domains.reduce((a, d) =>
  a + d.subdomains.reduce((b, s) => b + (s.checks || s.checkpoints || []).length, 0), 0)
console.log(`      检查点 ${totalCp}（应为 1296）`)

console.log(`[2/4] 生成/加载样本 n=${N_TARGET} dist=${DIST}${INPUTS_FILE ? ` inputs=${INPUTS_FILE}` : ''} …`)
let samples
if (INPUTS_FILE) {
  const raw = JSON.parse(readFileSync(INPUTS_FILE, 'utf8'))
  samples = (Array.isArray(raw) ? raw : raw.samples || []).map((s) => ({
    inputs: s.inputs || s, stratum: s.stratum || 'real',
  }))
  if (!samples.length) { console.error('真实样本文件为空'); process.exit(1) }
  console.log(`      载入真实样本 ${samples.length} 条（source=real）`)
} else {
  samples = Array.from({ length: N_TARGET }, () => syntheticSample())
  console.log(`      合成样本 ${samples.length} 条（source=synthetic）`)
}

console.log('[3/4] 逐样本评估并收集阳率 …')
const domainAcc = {}   // 卦① 域卦：{ EM: [value…] }
const groupsAcc = { si: {}, ci: {}, xi: {} }
let ok = 0
for (const s of samples) {
  const r = await evaluate('calibration', script, { inputs: s.inputs })
  const hx = (r.quad_hexagram || r.quad || {}).hexes || {}
  const hDi = hx.hex_di
  if (hDi && hDi.groups) for (const g of hDi.groups) {
    if (g.value == null) continue
    ;(domainAcc[g.key] = domainAcc[g.key] || []).push(g.value)
  }
  for (const [dim, key] of [['si', 'hex_si'], ['ci', 'hex_ci'], ['xi', 'hex_xi']]) {
    const h = hx[key]
    if (!h || !h.groups) continue
    for (const g of h.groups) {
      if (g.value == null) continue
      ;(groupsAcc[dim][g.key] = groupsAcc[dim][g.key] || []).push(g.value)
    }
  }
  ok++
}
console.log(`      完成 ${ok}/${samples.length}`)

console.log('[4/4] 计算分位并写基线 …')
const domains = {}
for (const [code, arr] of Object.entries(domainAcc)) {
  const vals = arr.filter((v) => typeof v === 'number').sort((a, b) => a - b)
  if (!vals.length) continue
  const guard = degenerateGuard(vals)
  domains[code] = guard.frozen
    ? { n: vals.length, coverage: Number((vals.length / samples.length).toFixed(4)), frozen: true, p25: null, p50: null, p75: null, min: fmt(vals[0]), max: fmt(vals[vals.length - 1]), ...(guard.note ? { note: guard.note } : {}) }
    : {
        n: vals.length,
        coverage: Number((vals.length / samples.length).toFixed(4)),
        frozen: false,
        p25: fmt(percentile(vals, 0.25)),
        p50: fmt(guard.p50),
        p75: fmt(percentile(vals, 0.75)),
        min: fmt(vals[0]),
        max: fmt(vals[vals.length - 1]),
        ...(guard.degenerate ? { degenerate: guard.degenerate, note: guard.note } : {}),
      }
  if (guard.frozen) console.warn(`  ⚠ 域 ${code} 冻结 → 恒阴`)
  else if (guard.degenerate) console.warn(`  ⚠ 域 ${code} ${guard.note}`)
}

const groups = {}
for (const dim of ['si', 'ci', 'xi']) {
  groups[dim] = {}
  for (const [key, arr] of Object.entries(groupsAcc[dim])) {
    const vals = arr.filter((v) => typeof v === 'number').sort((a, b) => a - b)
    if (!vals.length) continue
    const guard = degenerateGuard(vals)
    groups[dim][key] = guard.frozen
      ? { n: vals.length, coverage: Number((vals.length / samples.length).toFixed(4)), frozen: true, p25: null, p50: null, p75: null, min: fmt(vals[0]), max: fmt(vals[vals.length - 1]), ...(guard.note ? { note: guard.note } : {}) }
      : {
          n: vals.length,
          coverage: Number((vals.length / samples.length).toFixed(4)),
          frozen: false,
          p25: fmt(percentile(vals, 0.25)),
          p50: fmt(guard.p50),
          p75: fmt(percentile(vals, 0.75)),
          min: fmt(vals[0]),
          max: fmt(vals[vals.length - 1]),
          ...(guard.degenerate ? { degenerate: guard.degenerate, note: guard.note } : {}),
        }
    if (guard.frozen) console.warn(`  ⚠ 分组 ${dim}.${key} 冻结（阳率恒 ${vals[0]}）→ 恒阴`)
    else if (guard.degenerate) console.warn(`  ⚠ 分组 ${dim}.${key} ${guard.note}`)
  }
}

const baselines = {
  script_id: SCRIPT_ID,
  generated_at: new Date().toISOString(),
  sample_size: samples.length,
  seed: INPUTS_FILE ? null : SEED,
  quantile: 'p50（卦象编码默认阈值）',
  source: INPUTS_FILE ? 'real' : 'synthetic',
  domains,
  groups,
  strata: {},
  meta: {
    synthetic: !INPUTS_FILE,
    engine_note: '合成基线：分位阈值保证满熵（约 50% 样本判阳），但参照系本身是设计空间分层采样，非真实行业分布',
    distribution: INPUTS_FILE ? 'real-samples' : (DIST === 'uniform' ? 'uniform U(0.05,0.95)' : 'tiered 成熟度分层'),
    tier_weights: DIST === 'tiered' && !INPUTS_FILE
      ? TIERED.map((t) => ({ name: t.name, weight: t.w, range: [t.lo, t.hi] }))
      : null,
    domain_codes: DOMAIN_CODES,
    granularity: 'domain（域粒度输入 0~1；与检查点粒度基线不可混用）',
    replace_hint: '积累真实方案样本后：node scripts/calibrate_motor_baselines.mjs --inputs samples.json 重算即替换',
    degenerate_guard: 'p50==0 且 distinct>1 → 阈值提至最小正值（防 value>=0 全阳）；distinct<=1 → frozen 恒阴',
  },
}

writeFileSync(OUT_FILE, JSON.stringify(baselines, null, 2), 'utf8')
const frozenN = [...Object.values(domains), ...Object.values(groups).flatMap((g) => Object.values(g))]
  .filter((v) => v && v.frozen).length
const degenN = [...Object.values(domains), ...Object.values(groups).flatMap((g) => Object.values(g))]
  .filter((v) => v && v.degenerate).length
console.log(`\n✅ 已写出 ${OUT_FILE}`)
console.log(`   样本 ${samples.length} · 域 ${Object.keys(domains).length} · 分组 si/ci/xi 各 ${Object.keys(groups.si).length}/${Object.keys(groups.ci).length}/${Object.keys(groups.xi).length}`)
console.log(`   冻结组 ${frozenN} · 退化保护组 ${degenN} · source=${baselines.source}`)
