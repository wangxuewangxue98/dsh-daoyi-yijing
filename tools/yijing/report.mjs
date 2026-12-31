// report.mjs — 工具 yijing_report（详细推演报告，文件交接）
import { mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { evaluate } from '../../lib/yijing/reviewer.mjs'
import { getBuiltinScript, DEFAULT_SCRIPT_ID } from '../../lib/yijing/checkpoints.mjs'
import { loadCustomScript } from '../../lib/yijing/registry.mjs'
import { buildEffectiveConfig } from './divine.mjs'
import { quadText } from '../../lib/yijing/quad-hexagram.mjs'
import { buildDisclosure } from '../../lib/yijing/disclosure.mjs'

export const TOOL_PARAMS = {
  matter: { type: 'string', description: '决策事项（同 yijing_divine）' },
  script: {
    oneOf: [
      { type: 'string', description: '剧本 id：内置 motor-design / stock-trend / demo-384 / commercial，或已加载自定义剧本 id' },
      { type: 'object', additionalProperties: true, description: '自定义剧本 JSON 对象' },
    ],
    description: '剧本 id 或 JSON；缺省走默认剧本 motor-design',
  },
  inputs: { type: 'object', additionalProperties: true, description: '检查点取值覆盖' },
  reportStyle: { type: 'string', enum: ['classic', 'plain'], description: '报告风格' },
  model: {
    type: 'string',
    description: '可选：本次调用覆盖模型（厂商 id / 自定义模型名 / session=DSH 会话当前模型），缺省走插件配置默认',
  },
}

function formatReport(result) {
  const lines = []
  lines.push(
    '【太极结论】' +
      result.verdict +
      (result.verdict_grade && result.verdict_grade !== result.verdict ? `（${result.verdict_grade}）` : '') +
      ' / 风险 ' +
      result.risk_level +
      ' / 综合分 ' +
      result.overall_score +
      (typeof result.verdict_margin === 'number' ? `（距上一条通过线 ${result.verdict_margin >= 0 ? '+' : ''}${result.verdict_margin}）` : ''),
  )
  lines.push('【六十四卦】' + Object.keys(result.subdomain_results).length + ' 子领域')
  lines.push('【八宫汇总】')
  for (const d of Object.values(result.domain_results)) {
    lines.push(
      '  ' + d.bagua + '(' + d.name + ') ' + (d.score * 100).toFixed(0) + '%' + (d.strong_veto ? ' [否决]' : ''),
    )
  }
  lines.push('【四象】太阳=' + result.sixiang.太阳.length + ' 少阳=' + result.sixiang.少阳.length +
    ' 少阴=' + result.sixiang.少阴.length + ' 太阴=' + result.sixiang.太阴.length)
  lines.push('【三才】天=' + (result.sancai.tian?.score ?? 0) + ' 地=' + (result.sancai.di?.score ?? 0) +
    ' 人=' + (result.sancai.ren?.score ?? 0))
  if (result.llm) {
    const q = result.llm.quota || {}
    lines.push(
      '【云模型】' + (result.llm.active ? `${result.llm.provider}/${result.llm.model || '(默认)'}` : '未启用（离线模板）') +
        '｜LLM 额度 ' + (q.enabled === false ? '闸门关闭' : `${q.used}/${q.limit} 次/天（余 ${q.remaining}）`),
    )
    if (result.llm.quota_blocked) lines.push('【额度提示】' + result.llm.notice)
  }
  if (result.quad_hexagram && result.quad_hexagram.hexes) {
    lines.push(quadText(result.quad_hexagram)) // 四连卦（stock-trend 型剧本；其他剧本 null 不出段）
  }
  // v0.9.9 G1/G5：本卦→变卦转化谱（顺序证据，可审计；不参与 verdict 链）
  if (result.hexagram && result.hexagram.hexagram_sequence) {
    const s = result.hexagram.hexagram_sequence
    if (s.to_name) {
      lines.push(
        `【转化谱】${result.hexagram.name}(先天序 ${s.from_idx}) → ${s.to_name}(先天序 ${s.to_idx})` +
          `｜单爻翻 ${s.flipped_yaos.map((y) => y + 1).join(',')}｜汉明 ${s.hamming}｜` +
          (s.adjacent ? '先天序相邻' : '先天序跳变（卦变与数值序是两套规则）') +
          (s.transit_tone ? `｜卦义迁移 ${s.transit_tone.from}→${s.transit_tone.to}（诊断量）` : ''),
      )
    }
  }
  // v0.9.9 G7：未进卦的旁证域显式标注（只参与 verdict，不参与卦象）
  if (result.hexagram && Array.isArray(result.hexagram.excluded_domains) && result.hexagram.excluded_domains.length) {
    lines.push(
      '【旁证域】' + result.hexagram.excluded_domains.map((d) => `${d.code}(${d.name})`).join('、') +
        ' —— 未进卦（六爻仅 6 域），只参与 verdict 聚合',
    )
  }
  // v0.9.9 G4：呈现层披露块（固定文案、可审计；CONTRACT.md 不变式 2）
  const shapeSource = result.shape_profile && result.shape_profile.enabled ? result.shape_profile.source : null
  for (const l of buildDisclosure({ shapeSource })) lines.push(l)
  // v0.9.10 C 系列：信息量审计 / 冗余校验位 / 传感器精度 / 庚帖（全部加性审计段，不参与 verdict 链）
  if (result.info_audit) {
    const a = result.info_audit
    lines.push(
      `【信息量审计】表面 ${a.surface_bits} bits / 有效 ${a.effective_bits} bits` +
        `（检查点级直接取值 ${a.inputs.checkpoint_direct} + 宫级广播 ${a.inputs.domain_broadcast_domains.length} 域` +
        `${a.inputs.domain_broadcast_domains.length ? `：${a.inputs.domain_broadcast_domains.join('/')}` : ''}；NA/缺值 ${a.inputs.na + a.inputs.missing_or_abstain}）` +
        (a.quad_realized_names != null ? `；四连卦 realized 卦种 ${a.quad_realized_names}/4` : '') +
        ' —— 真信息量可算：有效比特才是本次推演的承载量，表面字段数不等于信息量',
    )
  }
  if (result.redundancy_checks) {
    const rc = result.redundancy_checks
    lines.push(
      `【冗余校验】四卦同源投影=${rc.quad_projection}｜tone-verdict 双轨=${rc.tone_verdict_track}` +
        `｜阳数-verdict 一致性=${rc.yao_verdict_consistency}（卦①阳 ${rc.yang_count}/6）` +
        (rc.note ? ` —— ${rc.note}` : '') +
        ' —— 冗余不是浪费，是自查能力；告警不推翻 verdict（CONTRACT 不变式 1）',
    )
  }
  if (result.sensor_precision) {
    const sp = result.sensor_precision
    const my = sp.hex_marginal_yaos || []
    lines.push(
      `【传感器精度】宫级 ±${sp.declared.domain} / 检查点级 ±${sp.declared.checkpoint}` +
        `；弱判定爻 ${my.length} 个` +
        (my.length
          ? `：${my.map((m) => `${m.yao}爻${m.code}(距阈 ${m.gap})`).join('、')}（在输入噪声内，阴阳为弱判定）`
          : '') +
        `；检查点级 marginal ${sp.checkpoint_marginal_count} 个`,
    )
  }
  if (result.compact_code) lines.push('【庚帖】' + result.compact_code + '（一行定长传输串：可张贴/可 grep/可作 golden 二级索引）')
  lines.push('【结论文案】\n' + result.conclusion_text)
  return lines.join('\n')
}

export async function runYijingReport(args = {}, config = {}, writeToDisk = false) {
  const scriptArg = args.script
  let script = scriptArg
  if (typeof script === 'string') {
    script = getBuiltinScript(script) || loadCustomScript(script) || config.defaultScript || DEFAULT_SCRIPT_ID
  }
  const result = await evaluate(args.matter || '(未提供)', script || DEFAULT_SCRIPT_ID, {
    inputs: args.inputs || {},
    reportStyle: args.reportStyle || config.reportStyle || 'classic',
    config: buildEffectiveConfig(config, args.model),
  })
  const text = formatReport(result)
  if (writeToDisk) {
    const dir = 'yijing_gray_logs'
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
    const path = dir + '/run-' + Date.now() + '.txt'
    writeFileSync(path, text, 'utf8')
    return { path, text, result }
  }
  return { text, result }
}

export async function registerYijingReport(ctx, config = {}) {
  const { defineTool } = await import('@deepseek-ai/dsh-tools')
  ctx.tools.register(
    defineTool({
      name: 'yijing_report',
      description: '生成详细推演报告（文件交接，恒 < 2000 行），并回灌 yijing_gray_logs/ 做灰度留痕。',
      parameters: TOOL_PARAMS,
      output: {
        schema: { type: 'string' },
        render: (_a, v) => [{ type: 'text', text: typeof v === 'string' ? v : JSON.stringify(v, null, 2) }],
      },
      async execute(args) {
        try {
          const out = await runYijingReport(args, config, true)
          return JSON.stringify({ path: out.path, preview: out.text.slice(0, 600) + '…' }, null, 2)
        } catch (err) {
          return JSON.stringify({ error: true, message: String(err?.message ?? err) }, null, 2)
        }
      },
    }),
  )
}

export default { runYijingReport, registerYijingReport, TOOL_PARAMS }
