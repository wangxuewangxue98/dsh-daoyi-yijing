// info-audit.mjs — 有效信息量审计（C1，v0.9.10）
//
// 方法论来源（《八字：一千年前的一次有损压缩》）：「真信息量可算」——
//   八字 518,400 种组合 < 19 比特，多出来的两个字是校验位而非信息位。
// 插件对应：表面信息量 = 检查点总数（1296/384）× 1 bit，但有效信息量远小于此：
//   - 检查点级真实取值（origin==='checkpoint' 且非缺值）→ 各 1 bit（可独立翻转）
//   - 宫级广播（origin==='domain'，LLM 宫级自评回填）→ 该宫只贡献 1 bit（宫值本身），
//     宫内 si/ci/xi 全为 f(宫值) 的确定函数 → 不贡献独立信息（v0.9.7 卦②③坍缩的信息论根因）
//   - NA / 缺值（half/abstain）→ 0 bit（无证据不占信息量，与冻结域同理）
// 输出侧辅证：四连卦 realized 卦种数 = 1（同象）→ 编码坍缩的显式信号。
// 纯加性审计字段：不参与 verdict 链（CONTRACT.md 不变式 1）。
// 用途：R5 learned shape / 坍缩治理的统一度量器——「learned 版有效比特 ≥ synthetic 版」可直接作回归断言。

/**
 * @param {object} db buildCheckpointDatabase 产物（checkpoints 含 na 标记）
 * @param {Map} evaluations cpId → { value, origin, missing, abstain, ... }
 * @param {object|null} quad resolveQuadHexagram 产物（可空 → 输出侧辅证缺省）
 * @returns {{surface_bits:number, effective_bits:number, inputs:object,
 *            quad_realized_names:number|null, broadcast_collapsed:boolean, note:string}}
 */
export function computeInfoAudit(db, evaluations, quad = null) {
  const total = db.checkpoints.length
  let checkpointBits = 0
  let domainCps = 0
  let na = 0
  let missing = 0
  const broadcastDomains = new Set()
  for (const cp of db.checkpoints) {
    if (cp.na) {
      na++
      continue
    }
    const ev = evaluations.get(cp.id)
    if (!ev || ev.abstain || ev.missing) {
      missing++
      continue
    }
    if (ev.origin === 'domain') {
      domainCps++
      if (cp.domain) broadcastDomains.add(cp.domain)
    } else if (ev.value != null) {
      checkpointBits++
    }
  }
  // 有效比特 = 可独立翻转的二元自由度：检查点级真实取值数 + 宫级广播域数（每广播域恰 1 bit）
  const effectiveBits = checkpointBits + broadcastDomains.size
  const quadNames = quad && quad.hexes
    ? [...new Set(Object.values(quad.hexes).map((h) => h.name))]
    : null
  return {
    surface_bits: total,
    effective_bits: effectiveBits,
    inputs: {
      checkpoint_direct: checkpointBits,
      domain_broadcast_domains: [...broadcastDomains].sort(),
      domain_broadcast_checkpoints: domainCps,
      na,
      missing_or_abstain: missing,
    },
    quad_realized_names: quadNames ? quadNames.length : null,
    broadcast_collapsed: domainCps > 0,
    note:
      '表面比特=检查点总数；有效比特=检查点级真实取值数 + 宫级广播域数' +
      '（广播域内 si/ci/xi 为宫值的确定函数，不贡献独立信息；NA/缺值不占信息量）。' +
      '四连卦 realized 卦种数=1 时为编码坍缩信号。本字段为审计量，不参与 verdict 链（CONTRACT 不变式 1）。',
  }
}

export default { computeInfoAudit }
