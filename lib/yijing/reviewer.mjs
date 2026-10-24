// reviewer.mjs — 推演师封装 + 报告生成（编排 decompose→map→judge→aggregate→conclude）
// 对应于 Python 原型 yijing_reviewer.py:47 IChingReviewer / :160 _generate_text_report
import {
  buildCheckpointDatabase,
  buildFullScript,
  getBuiltinScript,
  applyStrongOverride,
} from './checkpoints.mjs'
import {
  resolveValueWithOrigin,
  judgeYinYang,
  inputsCoverage,
} from './mapping.mjs'
import { aggregate, SWING_BAND_DEFAULT } from './aggregator.mjs'
import { resolveHexagramForScript, buildOrderFromScript, buildYaos } from './hexagram.mjs'
import { getHexagramText } from './hexagram-texts.mjs'
import { resolveQuadHexagram, quadText } from './quad-hexagram.mjs'
import { enhanceDivergenceReading } from './quad-divergence.mjs'
import { loadBaselines } from './baselines.mjs'
import { loadShape } from './shape.mjs'
import {
  decomposeWithCloudModel,
  concludeWithCloudModel,
  setCloudModelAdapter,
  resolveCloudSettings,
  getLlmQuotaSnapshot,
  consumeLlmQuotaBlock,
  consumeLlmRateInfo,
} from './cloud-model.mjs'

// 重新导出云模型接口，便于调用方统一从 reviewer 引入
export { decomposeWithCloudModel, concludeWithCloudModel, setCloudModelAdapter }

// 本次推演的 LLM 使用与额度画像（additive：离线时也有值，quota.enabled=false 或 used=0）
function buildLlmProfile(config, matter) {
  const settings = resolveCloudSettings(config)
  const quota = getLlmQuotaSnapshot(config)
  const block = consumeLlmQuotaBlock()
  const rate = consumeLlmRateInfo()
  let notice = block ? block.message : null
  if (rate && rate.queued) {
    const extra = `（免费 LLM 速率达上限，已排队等待约 ${Math.round(rate.waitMs)}ms 后放行，未降级）`
    notice = notice ? notice + '\n' + extra : extra
  }
  return {
    active: Boolean(settings.enabled),
    provider: settings.provider,
    model: settings.model || null,
    kind: settings.kind,
    matter_chars: String(matter || '').length,
    quota,
    quota_blocked: Boolean(block),
    rate, // 本次调用的速率队列许可信息（queued/waitMs/rateLimit）
    notice,
  }
}

// v0.9.3 缺陷②修复：零有效输入（coverage.provided===0）→ 风险厌恶口径。
// 缺值兜底 thresholdMid 给「通过边界」→ 全部检查点判阳 → 综合分 1.0 / 卦象恒乾 / verdict=可行，
// 这是缺数据「伪装成全阳」的假阳性。决策工具须 fail-closed：
// 强制 verdict=「不可行（数据不足）」、overall_score=0、risk=高，并打 verdict_insufficient_data 标记，
// 由调用方（工具层）的 degraded + next_action 解释原因、引导回填。
// 仅当 provided===0（无任何真实检查点/宫被覆盖）时触发；部分输入（coverage>0）仍按常规聚合，不受影响。
export function applyInsufficientDataOverride(agg, coverage, swingBand) {
  if (!coverage || coverage.provided !== 0) return agg
  const band =
    typeof swingBand === 'number' && Number.isFinite(swingBand) && swingBand >= 0
      ? swingBand
      : SWING_BAND_DEFAULT
  return {
    ...agg,
    verdict: '不可行',
    verdict_grade: '不可行',
    verdict_margin: null,
    risk_level: '高',
    overall_score: 0,
    verdict_insufficient_data: true,
    verdict_swing: {
      borderline: false,
      band,
      margin: null,
      side: 'below',
      decisive_line: 0.5,
      note: '数据不足，摇摆分析无意义',
    },
  }
}

// 主推演：matter(决策事项) + script(剧本) → 六层结论
export async function evaluate(matter, scriptOrId, opts = {}) {
  const resolved =
    typeof scriptOrId === 'string'
      ? getBuiltinScript(scriptOrId) || buildFullScript()
      : scriptOrId || buildFullScript()
  // v0.9.0 F-4②：强关联覆盖开关（默认现行为 = 代理量子域豁免否决；'include-proxies' 复现旧口径）
  const script =
    opts.strongOverride === 'include-proxies' ? applyStrongOverride(resolved) : resolved
  const inputs = opts.inputs || {}
  const config = opts.config || {}
  // v0.9.8 R5 轮廓展开：仅 opts.reshape===true 时加载并注入（默认关 → 零偏移 → 逐位不变）。
  const shape = opts.reshape === true ? loadShape(script.script_id) : null

  // L1→L7 分解（云模型驱动，离线降级为因数清单）
  const decomposition = await decomposeWithCloudModel(matter, script, { config, ...opts })

  // L7 阴阳判定（确定性；NA 检查点跳过，不造假、不计入）
  // v0.9.4 P0-2：剧本级 scoringPolicy.missingValue（'thresholdMid'=旧口径 | 'half' | 'abstain'）
  const db = buildCheckpointDatabase(script)
  const mvPolicy = (script.scoringPolicy && script.scoringPolicy.missingValue) || 'thresholdMid'
  const evaluations = new Map()
  for (const cp of db.checkpoints) {
    if (cp.na) continue
    const { value, origin } = resolveValueWithOrigin(cp, inputs)
    if (value == null && origin !== 'domain' && mvPolicy !== 'thresholdMid') {
      if (mvPolicy === 'abstain') {
        // 缺值等同 NA：标记 abstain，聚合层剔除出分母（不判阳、不计失败、不触发强关联否决）
        evaluations.set(cp.id, { value: null, yinYang: 0, pass: false, origin, missing: true, abstain: true })
      } else {
        // 'half'：缺值按 0.5 中性贡献——不判阳、不计失败、不触发强关联否决（passFactor=0.5）
        evaluations.set(cp.id, { value: null, yinYang: 0, pass: false, origin, missing: true, passFactor: 0.5 })
      }
      continue
    }
    const yinYang = judgeYinYang(cp, value, origin, { shape })
    evaluations.set(cp.id, { value, yinYang, pass: yinYang === 1, origin })
  }

  // L6→L2 聚合（确定性，verdict 唯一裁判）
  // v0.9.1 N-3：swingBand 可调（贴线摇摆带宽；默认 0.08）
  // v0.9.4 P0-2：scoringPolicy 贯通（half 缺值贡献 / domainCoverageWeighting 域覆盖折扣）
  let agg = aggregate(db, evaluations, { swingBand: opts.swingBand, scoringPolicy: script.scoringPolicy })

  // 输入覆盖画像（v0.6.0）：兜底率可审计，杜绝「缺值退化」不可察觉
  const coverage = inputsCoverage(db, inputs)

  // v0.9.3 缺陷②：零有效输入 → 风险厌恶口径（缺值兜底不得伪装为「可行」）
  agg = applyInsufficientDataOverride(agg, coverage, opts.swingBand)

  // L1 结论文案（云模型 or 模板）；卦象编码阈值可注入（基线分位 / 批次分位，缺省 absolute 0.5）
  const cloudText = await concludeWithCloudModel(agg, script, matter, { config, ...opts })
  const style = opts.reportStyle || config.reportStyle || 'classic'
  const conclusion = cloudText || generateConclusionText(agg, script, style, opts.hexThresholds || null)

  // 卦象显式字段（v0.6.0）：此前只嵌在 conclusion_text 里，调用方（工具/报告/测试）无法直接取，
  // 导致「单只股票是否触达 64 卦」不可观测。此处提到返回值，编码口径一并标注。
  const hexagram = buildHexagramField(agg, script, opts.hexThresholds || null)

  // 四连卦（v0.7.0 阶段1，加法）：与单卦同批 evaluations/agg 投影出四正交卦 + 一致性矩阵
  // v0.9.0：编码口径可配（F-5 thresholdBasis / F-9 ciGrouping），默认与 v0.8.x 逐位一致
  const baselines = opts.baselines || loadBaselines(script.script_id)
  const quad = resolveQuadHexagram(db, evaluations, script, baselines, agg, {
    thresholdBasis: opts.thresholdBasis,
    ciGrouping: opts.ciGrouping,
    // v0.9.1：N-1 口径护栏 / P1 敏感爻条数
    allowAbsoluteBasis: opts.allowAbsoluteBasis === true,
    fragileN: opts.fragileN,
  })

  // v0.9.1 P1：分歧深度解读的 LLM 扩写（仅显式开启 + 云模型已激活 + 确实分歧时才调用）
  if (opts.deepReading === true && quad && quad.consistency && quad.consistency.divergence) {
    try {
      quad.consistency.divergence = await enhanceDivergenceReading(quad.consistency.divergence, quad, {
        config,
        matter,
        verdict: agg.verdict,
        score: agg.overall_score,
      })
    } catch {
      /* 扩写失败 → 保留确定性解读，不影响主流程 */
    }
  }

  return {
    script_id: script.script_id,
    matter,
    decomposition,
    ...agg,
    inputs_coverage: coverage,
    hex_thresholds_used: Boolean(opts.hexThresholds && Object.keys(opts.hexThresholds).length),
    hexagram,
    quad_hexagram: quad,
    // v0.9.8 R5：形状表画像（未启用为 null）。source='synthetic' 表示为合成先验占位，非真实样本所学。
    shape_profile: shape ? { enabled: true, ...shape.meta } : { enabled: false, source: null },
    conclusion_text: conclusion,
    llm: buildLlmProfile(config, matter),
  }
}

/**
 * 卦象显式字段（v0.6.0）：name / 动爻 / 变卦 / 六爻阴阳 / 编码阈值来源。
 * 动爻口径：与生成文案的 resolveHexagramForScript 完全一致（同阈值、同 order）。
 */
export function buildHexagramField(agg, script, thresholds = null) {
  const scores = Object.fromEntries(
    Object.entries(agg.domain_results).map(([k, v]) => [k, v.score]),
  )
  const hx = resolveHexagramForScript(scores, script, thresholds || null)
  const order = buildOrderFromScript(script)
  const yaos = buildYaos(scores, order, thresholds || null)
  const thresholdUsed = {}
  for (const [code, v] of Object.entries(thresholds || {})) {
    if (typeof v === 'number') thresholdUsed[code] = v
  }
  return {
    name: hx.name,
    gua_ci: hx.name,
    moving_yao: hx.movingYao ? hx.movingYao.yaoIndex + 1 : null,
    changed: hx.changed ? hx.changed.name : null,
    yaos: yaos.map((y) => (y === 1 ? '阳' : '阴')),
    threshold_source: Object.keys(thresholdUsed).length ? 'baseline' : 'absolute(0.5)',
    thresholds: Object.keys(thresholdUsed).length ? thresholdUsed : null,
  }
}

/**
 * 确定性推演核心（v0.6.0 新增）：跳过 L1 云模型拆解/文案，只跑 L7 判定 → L6→L2 聚合。
 * 用途：基线校准（数百只不求文案，避免撞 LLM 速率闸）、批量预筛、单测基线。
 * 与 evaluate 的判定部分**完全同源**（同一 resolveValue/judgeYinYang/aggregate 链路），
 * 因此校准出的分位数与对话单只调用可比。
 * @returns {{script_id, domain_results, sancai, sixiang, verdict, risk_level, overall_score, has_veto, inputs_coverage}}
 */
export function evaluateDeterministic(scriptOrId, opts = {}) {
  const resolved =
    typeof scriptOrId === 'string'
      ? getBuiltinScript(scriptOrId) || buildFullScript()
      : scriptOrId || buildFullScript()
  const script =
    opts.strongOverride === 'include-proxies' ? applyStrongOverride(resolved) : resolved
  const inputs = opts.inputs || {}
  // v0.9.8 R5 轮廓展开：与 evaluate 同源（默认关）
  const shape = opts.reshape === true ? loadShape(script.script_id) : null
  const db = buildCheckpointDatabase(script)
  // v0.9.4 P0-2：与 evaluate 同源的 scoringPolicy 贯通（half 缺值 / 域覆盖折扣）
  const mvPolicy = (script.scoringPolicy && script.scoringPolicy.missingValue) || 'thresholdMid'
  const evaluations = new Map()
  for (const cp of db.checkpoints) {
    if (cp.na) continue
    const { value, origin } = resolveValueWithOrigin(cp, inputs)
    if (value == null && origin !== 'domain' && mvPolicy !== 'thresholdMid') {
      if (mvPolicy === 'abstain') {
        evaluations.set(cp.id, { value: null, yinYang: 0, pass: false, origin, missing: true, abstain: true })
      } else {
        evaluations.set(cp.id, { value: null, yinYang: 0, pass: false, origin, missing: true, passFactor: 0.5 })
      }
      continue
    }
    const yinYang = judgeYinYang(cp, value, origin, { shape })
    evaluations.set(cp.id, { value, yinYang, pass: yinYang === 1, origin })
  }
  const agg = aggregate(db, evaluations, { swingBand: opts.swingBand, scoringPolicy: script.scoringPolicy })
  const coverage = inputsCoverage(db, inputs)
  // v0.9.3 缺陷②：零有效输入 → 风险厌恶口径（与 evaluate 同源）
  const finalAgg = applyInsufficientDataOverride(agg, coverage, opts.swingBand)
  const baselines = opts.baselines || loadBaselines(script.script_id)
  const quad = resolveQuadHexagram(db, evaluations, script, baselines, agg, {
    thresholdBasis: opts.thresholdBasis,
    ciGrouping: opts.ciGrouping,
    // v0.9.1：N-1 口径护栏 / P1 敏感爻条数
    allowAbsoluteBasis: opts.allowAbsoluteBasis === true,
    fragileN: opts.fragileN,
  })
  const out = {
    script_id: script.script_id,
    ...finalAgg,
    inputs_coverage: coverage,
    quad_hexagram: quad,
    // v0.9.8 R5：形状表画像（未启用为 null）。source='synthetic' 表示为合成先验占位，非真实样本所学。
    shape_profile: shape ? { enabled: true, ...shape.meta } : { enabled: false, source: null },
  }
  if (opts.returnEvaluations) {
    out.evaluations = Object.fromEntries(evaluations)
  }
  return out
}

// 易经风格 / 工程报表风 结论文案（L1 太极文案层，可离线）
// thresholds（v0.6.0）：卦象编码阈值注入——基线分位（单事项）/ 批次分位（批量）；缺省 absolute 0.5
export function generateConclusionText(agg, script, style = 'classic', thresholds = null) {
  const baguaLines = Object.values(agg.domain_results)
    .map(
      (d) =>
        `${d.bagua}(${d.name}) ${(d.score * 100).toFixed(0)}%${d.strong_veto ? ' [否决]' : ''}`,
    )
    .join('；')
  if (style === 'plain') {
    return `结论=${agg.verdict}｜风险=${agg.risk_level}｜综合分=${agg.overall_score}｜${baguaLines}`
  }
  const tian = agg.sancai.tian?.score ?? 0
  const di = agg.sancai.di?.score ?? 0
  const ren = agg.sancai.ren?.score ?? 0
  // 真·64 卦动态映射：卦象由 8 宫阴阳分布决定，取代旧三元查表（最多 64 种）
  const scores = Object.fromEntries(
    Object.entries(agg.domain_results).map(([k, v]) => [k, v.score]),
  )
  const hx = resolveHexagramForScript(scores, script, thresholds || null)
  // v0.5.0：判词取自 64 卦判词库（每卦独立判词+建议），不再由 verdict 三选一充当卦判
  const hxText = getHexagramText(hx.name)
  const VERDICT_DESC = {
    可行: '刚健中正，宜进取',
    有条件可行: '行有艰险，宜审慎',
    不可行: '险而顺，宜止退',
  }
  const verdictDesc = VERDICT_DESC[agg.verdict] || ''
  const changedPart = hx.changed
    ? `动${hx.movingYao.yaoIndex + 1}爻变 ${hx.changed.name}（${getHexagramText(hx.changed.name).judgment}）`
    : ''
  const head = `${hx.name}：${hxText.judgment}（${hxText.advice}）` +
    (verdictDesc ? `。就当前八宫之势，${agg.verdict}——${verdictDesc}` : '')
  return (
    `${head}${changedPart ? `\n【变卦】${changedPart}` : ''}\n` +
    `【太极】${agg.verdict}（风险${agg.risk_level}，综合 ${(agg.overall_score * 100).toFixed(0)}%）\n` +
    `【三才】天 ${(tian * 100).toFixed(0)}%／地 ${(di * 100).toFixed(0)}%／人 ${(ren * 100).toFixed(0)}%\n` +
    `【八宫】${baguaLines}`
  )
}
