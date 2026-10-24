// gen_shape_prior.mjs — R5 轮廓展开：生成「域内中心化」的合成 shape 先验
//
// shape(d, si, ci) = amp × ( u(d,si,ci) − mean_{si,ci} u(d,·,·) )
//   u = 确定性种子伪随机 [-1,1]（mulberry32 + FNV-1a 混合，可复现）
//   中心化后每个域内 Σ_{si,ci} shape = 0 → 域内**均值**不变（阳率因阶跃特性仍会微动，由测试实测约束）
//
// ⚠ 诚实边界：本先验是**合成占位**，非工程数据、非真实样本所学。
//   用途：① 验证 R5 骨架能打破卦②③坍缩；② 提供可替换的参数表结构。
//   真实语义来自后续「真实样本学习」替换本文件（与翻默认基线同批数据）。
//
// 用法：node scripts/gen_shape_prior.mjs [--amp 0.12] [--seed 20261024]

import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const DIR = dirname(fileURLToPath(import.meta.url))
const OUT = join(DIR, '..', 'lib', 'yijing', 'shape-motor-v2.json')
const SCRIPT_PATH = join(DIR, '..', 'lib', 'yijing', 'scripts', 'motor-design-v2.mjs')

const FALLBACK_DOMAINS = ['EM', 'TH', 'ME', 'MT', 'EC', 'CM']

function mulberry32(a) {
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
function hashStr(s) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}
function arg(name, def) {
  const a = process.argv.slice(2)
  const i = a.indexOf('--' + name)
  return i >= 0 && a[i + 1] ? a[i + 1] : def
}

const AMP = Number(arg('amp', 0.12))
const SEED = Number(arg('seed', 20261024))
if (!Number.isFinite(AMP) || AMP < 0 || AMP > 1) {
  console.error('amp 必须为 0~1')
  process.exit(1)
}

// 域码优先取自真实剧本（避免硬编码漂移）；取不到才回落
let domains = FALLBACK_DOMAINS
let scriptName = null
try {
  const { pathToFileURL } = await import('node:url')
  const mod = await import(pathToFileURL(SCRIPT_PATH).href)
  const s = mod.default || mod
  if (s && Array.isArray(s.domains) && s.domains.length) {
    domains = s.domains.map((d) => d.code)
    scriptName = s.script_id
  }
} catch {
  /* 回落默认域码 */
}

// 结构选择：
//  · separable（默认）shape = A·(f_d(si) + g_d(ci))，f_d/g_d 各自中心化。
//    理由：噪声型（36 个独立值）按 si 求均值后每爻只残留 ~A/√6，被桶内 216 点平均稀释 → 解坍缩极弱。
//    可分离结构让 si / ci 方向各自拿满振幅，且 Σ_{si,ci}=6Σf+6Σg=0 仍满足中心化。
//  · noise：36 个独立中心化噪声（对照/回退用）。
const MODE = arg('mode', 'separable')

const entries = {}
const stats = []
for (const d of domains) {
  let sum = 0
  let maxAbs = 0
  if (MODE === 'separable') {
    const rngF = mulberry32(hashStr(`${d}:F:${SEED}`))
    const rngG = mulberry32(hashStr(`${d}:G:${SEED}`))
    const f = []
    const g = []
    for (let k = 0; k < 6; k++) f.push(rngF() * 2 - 1)
    for (let k = 0; k < 6; k++) g.push(rngG() * 2 - 1)
    const mf = f.reduce((a, b) => a + b, 0) / 6
    const mg = g.reduce((a, b) => a + b, 0) / 6
    const fc = f.map((x) => x - mf)
    const gc = g.map((x) => x - mg)
    for (let si = 1; si <= 6; si++) {
      for (let ci = 1; ci <= 6; ci++) {
        const sh = AMP * (fc[si - 1] + gc[ci - 1])
        const key = `${d}${String(si).padStart(2, '0')}${String(ci).padStart(2, '0')}`
        entries[key] = Number(sh.toFixed(6))
        sum += sh
        if (Math.abs(sh) > maxAbs) maxAbs = Math.abs(sh)
      }
    }
    stats.push({
      domain: d,
      sum: Number(sum.toFixed(12)),
      maxAbs: Number(maxAbs.toFixed(4)),
      f: fc.map((x) => Number((AMP * x).toFixed(4))),
      g: gc.map((x) => Number((AMP * x).toFixed(4))),
    })
  } else {
    const rng = mulberry32(hashStr(`${d}:${SEED}`))
    const u = []
    for (let si = 1; si <= 6; si++) for (let ci = 1; ci <= 6; ci++) u.push(rng() * 2 - 1)
    const mean = u.reduce((a, b) => a + b, 0) / u.length
    let k = 0
    for (let si = 1; si <= 6; si++) {
      for (let ci = 1; ci <= 6; ci++) {
        const sh = AMP * (u[k++] - mean)
        const key = `${d}${String(si).padStart(2, '0')}${String(ci).padStart(2, '0')}`
        entries[key] = Number(sh.toFixed(6))
        sum += sh
        if (Math.abs(sh) > maxAbs) maxAbs = Math.abs(sh)
      }
    }
    stats.push({ domain: d, sum: Number(sum.toFixed(12)), maxAbs: Number(maxAbs.toFixed(4)) })
  }
}

// 自检①：中心化（每域 Σ≈0）
const badCenter = stats.filter((s) => Math.abs(s.sum) > 1e-6)
if (badCenter.length) {
  console.error('中心化失败：', badCenter)
  process.exit(1)
}

// 自检②：键覆盖（每个活跃检查点的 id 前 6 位都能命中 shape 键）
let coverage = null
try {
  const { pathToFileURL } = await import('node:url')
  const mod = await import(pathToFileURL(SCRIPT_PATH).href)
  const s = mod.default || mod
  if (s && Array.isArray(s.domains)) {
    let total = 0
    let hit = 0
    for (const d of s.domains) {
      for (const sd of d.subdomains || []) {
        for (const c of sd.checks || []) {
          total++
          if (Object.prototype.hasOwnProperty.call(entries, String(c.id).slice(0, 6))) hit++
        }
      }
    }
    coverage = { total, hit, ratio: total ? Number((hit / total).toFixed(4)) : 0 }
  }
} catch {
  /* 剧本不可导入时跳过覆盖自检 */
}

const out = {
  version: 1,
  script_family: 'motor-design-v2',
  applies_to: ['motor-design-v2', 'motor-design-async', 'motor-design-pmsm'],
  source: 'synthetic',
  note:
    '合成先验（确定性伪随机 + 域内中心化），非工程数据、非真实样本所学。' +
    '仅用于验证 R5 骨架与解坍缩；真实语义由后续真实样本学习替换。',
  seed: SEED,
  amplitude: AMP,
  mode: MODE,
  centering: 'per-domain over (si,ci)，Σ_{si,ci} shape = 0',
  key_format: 'id 前 6 位 = 域(2) + 分域位(2) + 子域位(2)，覆盖该键下全部 6 个方面(xi)',
  generated_from: scriptName,
  domain_count: domains.length,
  entries,
}

writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n', 'utf8')

console.log('已生成：', OUT)
console.log('  amplitude =', AMP, ' seed =', SEED, ' domains =', domains.join('/'))
console.log('  entries   =', Object.keys(entries).length)
console.log('  中心化自检：每域 Σ 均为 0 ✓')
for (const s of stats) console.log(`    ${s.domain}: Σ=${s.sum}  max|shape|=${s.maxAbs}`)
if (coverage) console.log(`  键覆盖自检：${coverage.hit}/${coverage.total} (${(coverage.ratio * 100).toFixed(1)}%)`)
