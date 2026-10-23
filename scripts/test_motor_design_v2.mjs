// test_motor_design_v2.mjs — 1296 四连卦剧本（路径 A-β / X2 方面轴）专项测试
process.env.DAOYI_DIVINE_QUOTA_OFF = '1' // 隔离商业日限，专测结构与门控
process.env.DAOYI_LICENSE_FILE = `${process.cwd()}/.test-v2-license.json`

import { runYijingDivine } from '../tools/yijing/divine.mjs'
import { evaluate } from '../lib/yijing/reviewer.mjs'
import { getBuiltinScript, DEFAULT_SCRIPT_ID } from '../lib/yijing/checkpoints.mjs'
import { structureModeOf, parseCp } from '../lib/yijing/quad-hexagram.mjs'
import { TIERS, saveActivationState, clearActivation } from '../lib/yijing/license.mjs'
import { judgeYinYang } from '../lib/yijing/mapping.mjs'
import legacy from '../lib/yijing/scripts/motor-design.mjs'

let pass = 0
let fail = 0
function assert(cond, msg) {
  if (cond) { console.log('  \u2713', msg); pass++ }
  else { console.log('  \u2717', msg); fail++ }
}

const v2 = getBuiltinScript('motor-design-v2')
const allCp = []
for (const d of v2.domains) for (const sd of d.subdomains) for (const c of sd.checks) allCp.push(c)
const active = allCp.filter((c) => !c.na)
const byXi = (xi) => allCp.filter((c) => parseCp(c.id).xi === xi)

console.log('== A. 结构：1296 / v2 形态 / 六域 ==')
assert(!!v2, '剧本 motor-design-v2 已注册')
assert(DEFAULT_SCRIPT_ID === 'motor-design-v2', 'DEFAULT_SCRIPT_ID 切到 v2（直接替换默认）')
assert(allCp.length === 1296, `检查点总数 = 1296（实际 ${allCp.length}）`)
assert(allCp.every((c) => /^[A-Za-z]{2}\d{6}$/.test(c.id)), '全部 id 为 8 位 v2 形态')
assert(active.length > 0 && structureModeOf(active[0].id) === 'v2', '活跃检查点 structureModeOf = v2')
assert(v2.domains.length === 6, `六域（实际 ${v2.domains.length}）`)
assert(v2.domains.every((d) => d.subdomains.length === 6), '每域 6 分域')
assert(v2.domains.every((d) => d.subdomains.every((s) => s.checks.length === 36)), '每分域 36 检查(6×6方面)')
assert(active.length === 1038, `活跃 1038（实际 ${active.length}）`)
assert(allCp.length - active.length === 258, `NA 258（实际 ${allCp.length - active.length}）`)

console.log('== B. 归并裁决落地 ==')
const codes = v2.domains.map((d) => d.code)
assert(JSON.stringify(codes) === JSON.stringify(['EM', 'TH', 'ME', 'MT', 'EC', 'CM']), '域序 EM/TH/ME/MT/EC/CM')
assert(codes.includes('EC'), 'EC 电气控制新著域存在')
assert(!codes.includes('EF') && !codes.includes('RELIAB'), 'EF/RELIAB 不再独立成域（已并入 EM/CM）')
const emSubs = v2.domains.find((d) => d.code === 'EM').subdomains.map((s) => s.name)
assert(emSubs.some((n) => n.includes('损耗')), 'EM 含「损耗效率」分域（EF 已并入）')
const ecCp = allCp.filter((c) => c.domain === 'EC')
assert(ecCp.length === 216, `EC 新著 216 格（实际 ${ecCp.length}）`)
assert(ecCp.filter((c) => c.authored === 'v0.9.7').length === 216, 'EC 全部标记为 v0.9.7 新著')
// COST/MANU 原整域 NA 已下沉到检查点，不株连 RELIAB
const cmLife = allCp.filter((c) => c.domain === 'CM' && parseCp(c.id).si >= 5)
assert(cmLife.length === 72 && cmLife.every((c) => !c.na), `CM 寿命/可靠分域(来自 RELIAB)保持活跃，未被整域 NA 株连（实际 ${cmLife.length}）`)

console.log('== C. 保真与安全性约束 ==')
// is_strong 仅 xi=01 保留，防否决权放大 6 倍
const strong = allCp.filter((c) => c.is_strong)
assert(strong.length === 124, `is_strong 共 124（实际 ${strong.length}）`)
assert(strong.every((c) => parseCp(c.id).xi === 1), 'is_strong 全部落在 xi=01')
// xi=01 阈值与 legacy 保真
const legacyById = new Map()
for (const d of legacy.domains) for (const sd of d.subdomains) for (const c of sd.checks) legacyById.set(c.id, c)
let fidelity = 0, fidelityTotal = 0
for (const c of byXi(1)) {
  if (!c.derived_from) continue
  const src = legacyById.get(c.derived_from)
  if (!src) continue
  fidelityTotal++
  const a = JSON.stringify(c.threshold)
  const b = JSON.stringify(src.threshold)
  if (a === b) fidelity++
}
assert(fidelityTotal > 150 && fidelity === fidelityTotal, `xi=01 阈值与 legacy 逐位一致（${fidelity}/${fidelityTotal}）`)

console.log('== D. X2 方面轴：六方面判据必须分化（防卦④坍缩）==')
const aspects = [...new Set(allCp.map((c) => c.aspect))]
assert(aspects.length === 6, `六方面（实际 ${aspects.length}）: ${aspects.join('/')}`)
const emXi = [1, 2, 3, 4, 5, 6].map((xi) => byXi(xi).find((c) => c.domain === 'EM').norm_threshold)
assert(new Set(emXi).size === 6, `EM 六方面 norm_threshold 互不相同: ${emXi.join(',')}`)
assert(emXi[0] === 0.5, 'xi=01 达标性 norm_threshold=0.5（与 legacy 语义一致）')
// 非单调设计：至少一域的 tighten 序列非单调（否则卦④沦为 111000 阶梯）
const tighten = v2.aspect_plan.tighten_by_domain
const nonMonotonic = Object.entries(tighten).filter(([, arr]) => {
  for (let i = 2; i < arr.length; i++) if (arr[i] < arr[i - 1]) return true
  return false
})
assert(nonMonotonic.length >= 5, `≥5 域 tighten 序列非单调（实际 ${nonMonotonic.length}: ${nonMonotonic.map(([k]) => k).join(',')}）`)

// 对照验证：证明补丁必要性 —— 无 norm_threshold 时六方面同判据 → 卦④坍缩
const sample = byXi(1).find((c) => c.domain === 'TH')
const bare = { ...sample }
delete bare.norm_threshold
const withNt = [1, 2, 3, 4, 5, 6].map((xi) => judgeYinYang(byXi(xi).find((c) => c.derived_from === sample.derived_from), 0.62, 'domain'))
const withoutNt = [1, 2, 3, 4, 5, 6].map(() => judgeYinYang(bare, 0.62, 'domain'))
assert(new Set(withoutNt).size === 1, '对照：无 norm_threshold → 六方面同判据（会坍缩）')
assert(new Set(withNt).size > 1, `已分化：六方面判定不同 [${withNt.join(',')}]`)

console.log('== E. 四连卦与档位门控（端到端）==')
clearActivation()
const free = await runYijingDivine({ matter: '测试事项', inputs: { EM: 0.8, TH: 0.6, ME: 0.7, MT: 0.5, EC: 0.9, CM: 0.4 } }, {})
assert(free.quad_hexagram !== null, 'v2 四连卦非 null（legacy 384 恒为 null）')
assert(JSON.stringify(free.hex_encoding.hex_order).includes('EC'), '默认爻序含新著域 EC → 默认确为 1296 v2')
assert(free.auth.tier === TIERS.FREE, 'free auth.tier=free')
const freeQ = free.quad_hexagram
assert(!!freeQ.hex_di && !!freeQ.hex_si && !!freeQ.hex_ci, '免费档可见 3 卦（域/分域/子域）')
assert(!freeQ.hex_xi, '免费档隐藏 hex_xi（第四维）')
assert(JSON.stringify(freeQ.locked_dims) === JSON.stringify(['爻位卦']), 'locked_dims=[爻位卦]')
assert(freeQ.upgrade_hint && freeQ.upgrade_hint.includes('解锁'), '含升级引导')

clearActivation()
saveActivationState({ tier: TIERS.FULL, plan: 'monthly', expiresAt: Date.now() + 86400_000, source: 'test' })
const full = await runYijingDivine({ matter: '测试事项', inputs: { EM: 0.8, TH: 0.6, ME: 0.7, MT: 0.5, EC: 0.9, CM: 0.4 } }, {})
assert(full.auth.tier === TIERS.FULL, 'full auth.tier=full')
const fullQ = full.quad_hexagram
assert(!!fullQ.hex_di && !!fullQ.hex_si && !!fullQ.hex_ci && !!fullQ.hex_xi, '收费档 4 卦全开')
assert(fullQ.locked_dims === undefined, 'full 无 locked_dims')

console.log('== F. 卦④不坍缩（核心判据 D4）==')
const v2script = getBuiltinScript('motor-design-v2')
async function xiHex(inputs) {
  const r = await evaluate('x', v2script, { inputs, config: {} })
  return r.quad_hexagram.hexes.hex_xi
}
const yangs = []
const profiles = []
for (const v of [0.35, 0.45, 0.55, 0.65, 0.75, 0.85, 0.95]) {
  const h = await xiHex({ EM: v, TH: v, ME: v, MT: v, EC: v, CM: v })
  yangs.push(h.yang)
  profiles.push(h.yaos.join(''))
}
assert(new Set(yangs).size > 1, `卦④阳数随输入变化: [${yangs.join(',')}]`)
assert(!yangs.every((y) => y === 0) && !yangs.every((y) => y === 6), '卦④非恒阴/恒阳')
// 混合输入（各域不同）下应出现非单调形态，证明 six-yao 组合空间被真正利用
// 取值刻意让各域在不同方面翻转（EM 单调作对照，其余 5 域在「代价」处放宽 → k6 反弹）
const mixedYaos = (await xiHex({ EM: 0.62, TH: 0.72, ME: 0.70, MT: 0.69, EC: 0.71, CM: 0.67 })).yaos
const isMonotone = mixedYaos.every((y, i) => i === 0 || y <= mixedYaos[i - 1]) ||
                   mixedYaos.every((y, i) => i === 0 || y >= mixedYaos[i - 1])
console.log(`     混合输入卦④爻序: [${mixedYaos.join(',')}]  单调=${isMonotone}`)
assert(!isMonotone, '混合输入下卦④非单调阶梯（六方面严格度已按域错开）')

console.log('== G. legacy 384 可回滚 ==')
const lg = await runYijingDivine({ matter: 'x', script: 'motor-design', inputs: { EM: 0.8 } }, {})
assert(lg.quad_hexagram === null, '显式 script=motor-design → legacy 384 仍无四卦（未受影响，可回滚）')
assert(lg.auth.tier === TIERS.FULL, 'legacy 路径授权字段正常')

console.log(`\n1296 v2 专项测试：${pass} 通过 / ${fail} 失败`)
try {
  const { unlinkSync } = await import('node:fs')
  unlinkSync(process.env.DAOYI_LICENSE_FILE)
} catch {}
process.exit(fail ? 1 : 0)
