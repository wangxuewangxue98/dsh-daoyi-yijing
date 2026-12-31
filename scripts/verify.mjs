// verify.mjs — 裸 Node 离线自检（零依赖，不依赖 DSH Runtime）
// 复用 Python 原型的“规范 384 结构”向量做交叉校验：同一组输入，判定/聚合结论可复现。
import {
  buildFullScript,
  getBuiltinScript,
  buildCheckpointDatabase,
} from '../lib/yijing/checkpoints.mjs'
import { evaluate } from '../lib/yijing/reviewer.mjs'

let failures = 0
function assert(cond, msg) {
  if (cond) console.log('  \u2713', msg)
  else {
    console.log('  \u2717', msg)
    failures++
  }
}

console.log('== 易经推演-万事决 verify ==')

// ── 规范 384 结构（demo-384）──
const demo = buildFullScript()
const dbDemo = buildCheckpointDatabase(demo)
assert(dbDemo.checkpoints.length === 384, `demo 检查点总数=384 (实际 ${dbDemo.checkpoints.length})`)
assert(Object.keys(dbDemo.subdomainIndex).length === 64, `demo 子领域数=64 (实际 ${Object.keys(dbDemo.subdomainIndex).length})`)
assert(Object.keys(dbDemo.domainIndex).length === 8, `demo 顶层域数=8 (实际 ${Object.keys(dbDemo.domainIndex).length})`)

// ── 真实 motor-design 剧本 ──
const md = getBuiltinScript('motor-design')
assert(!!md, 'motor-design 内置剧本已注册')
const dbMd = buildCheckpointDatabase(md)
assert(dbMd.checkpoints.length === 384, `motor-design 检查点总数=384 (实际 ${dbMd.checkpoints.length})`)
const activeMd = dbMd.checkpoints.filter((c) => !c.na).length
const naMd = dbMd.checkpoints.filter((c) => c.na).length
assert(activeMd === 226, `motor-design 活跃检查点=226 (实际 ${activeMd})`)
assert(naMd === 158, `motor-design NA 检查点=158 (实际 ${naMd})`)
assert(dbMd.coverage === undefined, 'buildCheckpointDatabase 不自带 coverage（由 aggregate 计算）')
assert(dbMd.checkpoints.find((c) => c.id === 'EM01C01')?.na === false, 'EM01C01 活跃（非 NA）')
assert(dbMd.checkpoints.find((c) => c.id === 'COST01C01')?.na === true, 'COST01C01 属 NA 域')
assert(dbMd.checkpoints.find((c) => c.id === 'EM07C01')?.na === true, 'EM07C01 单点 NA')

// ── 场景 A：demo 全达标 → 可行（无否决，综合分=1）──
const allPass = Object.fromEntries(dbDemo.checkpoints.map((c) => [c.id, 1.0]))
const rA = await evaluate('测试事项', demo, { inputs: allPass })
assert(rA.verdict === '可行', `场景A demo 全达标 verdict=可行 (实际 ${rA.verdict})`)
assert(rA.has_veto === false, '场景A demo 无否决')
assert(Math.abs(rA.overall_score - 1) < 1e-9, `场景A demo 综合分=1 (实际 ${rA.overall_score})`)

// ── 场景 B：demo 单个强关联失败 → 一票否决 → 不可行 ──
const rB = await evaluate('测试事项', demo, { inputs: { D01S1C1: 0.1 } })
assert(rB.has_veto === true, '场景B demo 触发强关联一票否决')
assert(rB.verdict === '不可行', `场景B demo verdict=不可行 (实际 ${rB.verdict})`)

// ── 场景 C：demo 缺输入（零有效输入）→ 风险厌恶口径：verdict 强制为「不可行（数据不足）」──
const rC = await evaluate('测试事项', 'demo-384', {})
assert(rC.script_id === 'demo-384', '场景C 默认剧本 demo-384 解析成功')
assert(rC.verdict === '不可行', `场景C 缺输入 → 不可行（数据不足）(实际 ${rC.verdict})`)
assert(rC.verdict_insufficient_data === true, '场景C 标记 verdict_insufficient_data')
assert(rC.overall_score === 0, `场景C 综合分强制为 0（实际 ${rC.overall_score}）`)

// ── 场景 D：motor-design 缺输入（零有效输入）→ 不可行（数据不足）+ 覆盖率 ──
const rD = await evaluate('测试事项', 'motor-design', {})
assert(rD.script_id === 'motor-design', '场景D motor-design 解析成功')
assert(rD.coverage.active === 226, `场景D 活跃=226 (实际 ${rD.coverage.active})`)
assert(rD.coverage.na === 158, `场景D NA=158 (实际 ${rD.coverage.na})`)
assert(Math.abs(rD.coverage.coverage - 226 / 384) < 1e-9, `场景D 覆盖率=${rD.coverage.coverage.toFixed(4)}`)
assert(rD.na_domains.includes('COST') && rD.na_domains.includes('MANU'), '场景D NA 域含 COST/MANU')
assert(rD.verdict === '不可行', `场景D 缺输入 → 不可行（数据不足）(实际 ${rD.verdict})`)
assert(rD.verdict_insufficient_data === true, '场景D 标记 verdict_insufficient_data')

// ── 场景 E：motor-design 强关联失败（EM01C01=0，气隙磁密超下界）→ 否决 不可行 ──
const rE = await evaluate('测试事项', 'motor-design', { inputs: { EM01C01: 0.1 } })
assert(rE.has_veto === true, '场景E motor-design 触发强关联一票否决')
assert(rE.verdict === '不可行', `场景E motor-design verdict=不可行 (实际 ${rE.verdict})`)

// ── 场景 F：motor-design boolean 项口径（TH02C01 冷却方式适配 boolean(1,1)，传 1→阳）──
const rF = await evaluate('测试事项', 'motor-design', { inputs: { TH02C01: 1 } })
const th02 = (rF.subdomain_results['TH/冷却效率']) || null
assert(th02 && th02.strong_veto === false, '场景F TH/冷却效率 无否决（boolean=1 判阳）')

// ── 场景 G：golden replay 版本回归门（v0.9.4 P1-4）──
// 54 只冻结信号重放与快照逐股比对；差异=核心评分链路被改动（应在 CHANGELOG 显式声明后 --update）
{
  try {
    const { runReplayGolden } = await import('./replay_golden.mjs')
    const { readFileSync } = await import('node:fs')
    const { dirname, join } = await import('node:path')
    const { fileURLToPath } = await import('node:url')
    const here = dirname(fileURLToPath(import.meta.url))
    const snap = JSON.parse(readFileSync(join(here, 'golden_snapshot.json'), 'utf8'))
    const full = await runReplayGolden()
    const { summary, results } = full
    assert(
      summary.n === snap.summary.n && JSON.stringify(summary.verdict_dist) === JSON.stringify(snap.summary.verdict_dist) && summary.veto_n === snap.summary.veto_n,
      `场景G golden replay 摘要一致（n=${summary.n}，dist=${JSON.stringify(summary.verdict_dist)}，veto=${summary.veto_n}）`,
    )
    const snapByName = new Map(snap.results.map((x) => [x.name, x]))
    let mismatch = 0
    for (const r of results) {
      const o = snapByName.get(r.name)
      if (!o || JSON.stringify(r) !== JSON.stringify(o)) mismatch++
    }
    assert(mismatch === 0, `场景G golden replay 逐股一致（${results.length - mismatch}/${results.length}）`)
  } catch (e) {
    assert(false, `场景G golden replay 执行异常：${e && e.message}`)
  }
}

// ── 场景 H：先天序与转化谱（v0.9.9 G1/G2/G5；与视频三组反例逐一对上）──
{
  const { hexIndexFromYaos, hexagramIndexOf } = await import('../lib/yijing/hexagram.mjs')
  const {
    hammingOfYaos,
    isAdjacentInHexOrder,
    allYaoFlipSpectrum,
    resolveHexagramSequence,
  } = await import('../lib/yijing/hexagram-sequence.mjs')
  assert(hexagramIndexOf('乾为天') === 63 && hexagramIndexOf('坤为地') === 0, `先天序端点：乾=63、坤=0 (实际 ${hexagramIndexOf('乾为天')}/${hexagramIndexOf('坤为地')})`)
  const gou = [0, 1, 1, 1, 1, 1] // 天风姤：下巽(下断)上乾
  const fu = [1, 0, 0, 0, 0, 0] // 地雷复：下震(仰盂)上坤
  const bo = [0, 0, 0, 0, 0, 1] // 山地剥：下坤上艮(覆碗)
  assert(hexIndexFromYaos(gou) === 31 && hexIndexFromYaos(fu) === 32 && hexIndexFromYaos(bo) === 1, `先天序：姤=31、复=32、剥=1 (实际 ${hexIndexFromYaos(gou)}/${hexIndexFromYaos(fu)}/${hexIndexFromYaos(bo)})`)
  assert(hammingOfYaos(gou, fu) === 6 && isAdjacentInHexOrder(31, 32), `视频反例①②：姤(31)+1=复(32) 数值只加 1 而六爻全翻（hamming=6 且先天序相邻）`)
  assert(hammingOfYaos([0, 0, 0, 0, 0, 0], bo) === 1, `视频反例③：坤(0)→剥(1) 单爻翻转（hamming=1）`)
  const spectrum = allYaoFlipSpectrum(gou)
  assert(spectrum.length === 6 && spectrum.every((e) => e.hex_idx != null), `全量单爻翻转谱：6 爻各有去向 (${spectrum.length})`)
  const seq = resolveHexagramSequence(gou, { code: 'TEST', yaoIndex: 0 })
  assert(seq.to_name === '乾为天' && seq.direction === 'jump' && seq.transit_jump === true, `转化谱主入口：姤翻初爻→乾为天，先天序跳变 transit_jump=true (实际 ${seq.to_name}/${seq.direction})`)
  assert(seq.transit_tone && seq.transit_tone.from === 'neutral' && seq.transit_tone.to === 'auspicious' && seq.transit_tone.flip === true, `transit_tone 迁移诊断：姤(平)→乾(吉)，flip=true`)
  assert(seq.hamming === 1 && seq.flipped_yaos.length === 1, `单爻翻转口径：hamming=1（movingYao 保留作最显著单爻）`)
  const seqNone = resolveHexagramSequence(gou, null)
  assert(seqNone.to_idx === null && Array.isArray(seqNone.spectrum) && seqNone.spectrum.length === 6, `无动爻：转化谱诚实降级（仅全量翻转谱）`)
}

// ── 场景 I：呈现层元断言（v0.9.9 G4/G6；CONTRACT.md 负面清单 + verdict 不读 tone）──
{
  // ① 契约文件存在且三条不变式齐全
  const { existsSync, readFileSync } = await import('node:fs')
  const { dirname, join } = await import('node:path')
  const { fileURLToPath } = await import('node:url')
  const libDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'lib', 'yijing')
  const contractPath = join(libDir, 'CONTRACT.md')
  const hasContract = existsSync(contractPath)
  const contractText = hasContract ? readFileSync(contractPath, 'utf8') : ''
  assert(hasContract, 'G6：lib/yijing/CONTRACT.md 存在')
  assert(
    hasContract && contractText.includes('不变式 1') && contractText.includes('不变式 2') && contractText.includes('不变式 3'),
    'G6：CONTRACT.md 三条不变式齐全（verdict 单一裁判 / 卦象只做结构化表达 / 结构对齐≠运算等同）',
  )
  // ② T1 双轨 tone：诊断口径由阳数导出
  const { toneDiagnosticFromYang } = await import('../lib/yijing/hexagram-texts.mjs')
  assert(
    toneDiagnosticFromYang(6) === 'auspicious' && toneDiagnosticFromYang(5) === 'auspicious' &&
      toneDiagnosticFromYang(4) === 'neutral' && toneDiagnosticFromYang(3) === 'neutral' &&
      toneDiagnosticFromYang(2) === 'ominous' && toneDiagnosticFromYang(0) === 'ominous',
    'G4：tone_diagnostic 阳数口径（≥5 吉 / 3~4 平 / ≤2 凶）',
  )
  // ③ verdict 不读 tone 的经验断言：全阴「坤为地」卦义吉 而 verdict=不可行（互不隶属）
  const { getHexagramText } = await import('../lib/yijing/hexagram-texts.mjs')
  const allZero = Object.fromEntries(dbDemo.checkpoints.map((c) => [c.id, 0.0]))
  const rZero = await evaluate('测试事项', demo, { inputs: allZero })
  assert(
    rZero.verdict === '不可行' && rZero.hexagram.name === '坤为地' && getHexagramText('坤为地').tone === 'auspicious',
    `G4/不变式1：全阴坤为地（卦义吉）而 verdict=${rZero.verdict} —— verdict 全程不读 tone`,
  )
  // ④ 呈现层披露块在场
  assert(
    typeof rZero.conclusion_text === 'string' && rZero.conclusion_text.includes('结构化表达外壳'),
    'G4：结论文案携带披露（卦象=结构化外壳，verdict 独立产出）',
  )
  // ⑤ 呈现层吉凶承诺黑名单扫描（负面清单）
  const { FORBIDDEN_PROMISE_WORDS } = await import('../lib/yijing/disclosure.mjs')
  const texts = [rA.conclusion_text, rZero.conclusion_text, rB.conclusion_text, rC.conclusion_text, rD.conclusion_text]
  const hits = []
  for (const t of texts) {
    for (const w of FORBIDDEN_PROMISE_WORDS) if (String(t).includes(w)) hits.push(w)
  }
  assert(hits.length === 0, `G6 元断言：呈现层无吉凶承诺措辞（黑名单 ${FORBIDDEN_PROMISE_WORDS.length} 词 × ${texts.length} 文本，命中 ${hits.length}）`)
  // ⑥ 报告层：披露块 + 转化谱 + 旁证域 出段
  const { runYijingReport } = await import('../tools/yijing/report.mjs')
  const rep = await runYijingReport({ matter: '测试事项', script: 'motor-design' })
  assert(rep.text.includes('【口径披露】'), 'G4：报告携带【口径披露】块')
  assert(rep.text.includes('【转化谱】'), 'G1：报告携带【转化谱】（先天序/汉明/卦义迁移）')
  assert(rep.text.includes('【旁证域】'), 'G7：报告携带【旁证域】（未进卦只参与 verdict 的域显式标注）')
  assert(
    rep.result.hexagram && rep.result.hexagram.hexagram_sequence && rep.result.hexagram.hexagram_sequence.spectrum.length === 6,
    'G1：报告结果内嵌 hexagram_sequence（含 6 爻翻转谱）',
  )
  // ⑦ T1：四卦带 tone_diagnostic，且离群判据可被诊断口径触发
  //   （motor-design 7 位 id 不支持四连卦 → 用 stock-trend-v2 1296 剧本验证）
  const repV2 = await runYijingReport({ matter: '测试事项', script: 'stock-trend-v2', inputs: {} })
  const v2Hexes = (repV2.result.quad_hexagram && repV2.result.quad_hexagram.hexes) || {}
  const dims4 = ['hex_di', 'hex_si', 'hex_ci', 'hex_xi']
  assert(
    dims4.every((k) => v2Hexes[k] && v2Hexes[k].tone_diagnostic != null),
    'G4/T1：四连卦各卦携带 tone_diagnostic（离群判据用诊断口径）',
  )
  const div = repV2.result.quad_hexagram && repV2.result.quad_hexagram.consistency && repV2.result.quad_hexagram.consistency.divergence
  assert(div && div.tone_diagnostic_map != null, 'G4/T1：分歧解读透出 tone_diagnostic_map（诊断口径映射）')
}

// ── 场景 J：C 系列验收（v0.9.10；压缩五问——信息量可算 / 冗余校验 / 传感器精度 / 分桶 / 迁移谱 / 庚帖 / 字段三态）──
{
  // ① C1 信息量审计：宫级广播 → 表面 384 bits / 有效 8 bits（广播域内 si/ci/xi 为宫值的确定函数）
  const rDom = await evaluate('测试事项', demo, { inputs: Object.fromEntries(dbDemo.checkpoints.map((c) => [c.domain, 0.6]).filter(([k], i, a) => a.findIndex((x) => x[0] === k) === i)) })
  assert(
    rDom.info_audit && rDom.info_audit.surface_bits === 384 && rDom.info_audit.effective_bits === 8 &&
      rDom.info_audit.inputs.domain_broadcast_domains.length === 8 && rDom.info_audit.broadcast_collapsed === true,
    `C1：宫级广播 审计 表面 384 / 有效 8 bits（8 域广播，broadcast_collapsed=true）(实际 ${rDom.info_audit && rDom.info_audit.effective_bits})`,
  )
  // ①b C1 对照：检查点级直接取值（384 个各 1 bit）→ 有效比特=检查点数（无广播吞噬）
  const rDirect = await evaluate('测试事项', demo, { inputs: allPass })
  assert(
    rDirect.info_audit && rDirect.info_audit.effective_bits === 384 && rDirect.info_audit.inputs.checkpoint_direct === 384,
    `C1：检查点级直接取值 → 有效比特=检查点数（无广播吞噬）(实际 ${rDirect.info_audit && rDirect.info_audit.effective_bits})`,
  )
  // ② C2 一致性门：pass / skip / fail 三态
  assert(rA.redundancy_checks && rA.redundancy_checks.yao_verdict_consistency === 'pass', 'C2：正常样例 一致性=pass')
  assert(rB.redundancy_checks && rB.redundancy_checks.yao_verdict_consistency === 'skip', 'C2：否决样例 一致性=skip（verdict 由规则主导）')
  {
    // 构造 fail 样例：卦①阳 5/6 而 verdict=不可行（无否决）
    //   每域 48 检查点（8 强关联恒阳）。D01~D06 弱阳 20 个 → 域分 28/48=0.583 → 爻阳；
    //   D07/D08 仅强关联项阳 → 域分 8/48=0.167 → 爻阴。
    //   卦①六爻 = 下[D05,D06,D07]+上[D01,D02,D03] → 阳 5/6；
    //   综合 (6×0.583+2×0.167)/8≈0.479 < 0.5 → 不可行、无否决。
    const c2Inputs = {}
    const weakSeen = {}
    for (const cp of dbDemo.checkpoints) {
      const dom = cp.id.slice(0, 3)
      const isStrong = Number(cp.id[6]) === 1
      let yang
      if (['D01', 'D02', 'D03', 'D04', 'D05', 'D06'].includes(dom)) {
        if (isStrong) yang = true
        else {
          weakSeen[dom] = (weakSeen[dom] || 0) + 1
          yang = weakSeen[dom] <= 20
        }
      } else {
        yang = isStrong
      }
      c2Inputs[cp.id] = yang ? 0.6 : 0.1
    }
    const rC2 = await evaluate('测试事项', demo, { inputs: c2Inputs })
    assert(
      rC2.verdict === '不可行' && rC2.has_veto === false,
      `C2 构造：阳5/域卦 vs 不可行样例成立（verdict=${rC2.verdict}，veto=${rC2.has_veto}）`,
    )
    assert(
      rC2.redundancy_checks && rC2.redundancy_checks.yao_verdict_consistency === 'fail' &&
        rC2.redundancy_checks.yang_count === 5 && rC2.redundancy_checks.note,
      `C2：阳数-verdict 一致性门命中 fail（阳 ${rC2.redundancy_checks && rC2.redundancy_checks.yang_count}/6）——告警不推翻 verdict（${rC2.verdict} 保持原判）`,
    )
  }
  // ③ C3 传感器精度：LLM 宫级自评 0.52（距 0.5 仅 0.02 ≤ ±0.05）→ marginal 弱判定
  const rC3 = await evaluate('测试事项', 'motor-design', { inputs: { EM: 0.52 } })
  assert(
    rC3.sensor_precision && rC3.sensor_precision.checkpoint_marginal_count > 0 &&
      rC3.sensor_precision.declared.domain === 0.05,
    `C3：宫级自评 0.52 → 检查点级 marginal（count ${rC3.sensor_precision && rC3.sensor_precision.checkpoint_marginal_count}，precision ±0.05）`,
  )
  assert(
    rC3.hexagram && Array.isArray(rC3.hexagram.marginal_yaos) && rC3.hexagram.marginal_yaos.length > 0 &&
      rC3.hexagram.marginal_yaos.some((m) => m.code === 'EM'),
    'C3：卦① 弱判定爻标注（EM 距阈 0.02 在输入噪声内）',
  )
  assert(
    rC.sensor_precision && rC.sensor_precision.checkpoint_marginal_count === 0,
    'C3：无输入/远阈值 → 无误报 marginal',
  )
  // ④ C4 庚帖：格式 + 确定性（同输入两次推演同一串）
  const { buildCompactCode } = await import('../lib/yijing/compact-code.mjs')
  const codeParts = String(rA.compact_code || '').split('|')
  assert(
    codeParts.length === 8 && codeParts[0] === 'DJY' && /^v\d+\.\d+\.\d+$/.test(codeParts[1]) && /^[0-9a-f]{8}$/.test(codeParts[7]),
    `C4：庚帖格式（8 段 DJY|版本|剧本|verdict|卦象(先天序)|口径|覆盖|hash8）：${rA.compact_code}`,
  )
  const rA2 = await evaluate('测试事项', demo, { inputs: allPass })
  assert(rA2.compact_code === rA.compact_code, 'C4：同输入两次推演 → 同一庚帖（跨会话可复现）')
  assert(buildCompactCode(rA) === rA.compact_code, 'C4：buildCompactCode 纯函数与引擎产物一致')
  // ⑤ C5 分桶同伴数：批内同（卦，verdict）桶计数
  const { bucketizeBatch } = await import('./divine_batch_stocks.mjs')
  const fakeResults = [
    { hexagram: { name: '乾为天' }, verdict: '可行' },
    { hexagram: { name: '乾为天' }, verdict: '可行' },
    { hexagram: { name: '坤为地' }, verdict: '不可行' },
  ]
  bucketizeBatch(fakeResults)
  assert(
    fakeResults[0].bucket && fakeResults[0].bucket.peers === 2 && fakeResults[1].bucket.share != null &&
      fakeResults[2].bucket.peers === 1,
    'C5：分桶同伴数（同卦同 verdict 批内 peers/share；分桶标签≠身份证）',
  )
  // ⑥ C6 迁移谱：computeMigration 纯函数 + 已发布基线携带 meta.migration（v0.9.5 欠账补录）
  const { computeMigration } = await import('../lib/yijing/baseline-migration.mjs')
  const migRows = [
    { name: '甲', scores: { D01: 0.9, D02: 0.9, D03: 0.9, D04: 0.9, D05: 0.9, D06: 0.9, D07: 0.9, D08: 0.9 }, verdict: '可行', prevVerdict: '可行' },
    { name: '乙', scores: { D01: 0.1, D02: 0.1, D03: 0.1, D04: 0.1, D05: 0.1, D06: 0.1, D07: 0.1, D08: 0.1 }, verdict: '不可行', prevVerdict: '不可行' },
  ]
  const mig = computeMigration(migRows, demo, { D01: 0.95, D02: 0.95, D03: 0.95, D04: 0.95, D05: 0.95, D06: 0.95, D07: 0.95, D08: 0.95 }, null)
  assert(
    mig && typeof mig.hexagram_moves === 'number' && mig.verdict_flips === 0 && Array.isArray(mig.sample_moves),
    `C6：迁移谱纯函数（换卦 ${mig.hexagram_moves}/2，verdict 翻面 0，方向 ${JSON.stringify(mig.move_direction)}）`,
  )
  const { readFileSync: rfJ } = await import('node:fs')
  const { dirname: dJ, join: jJ } = await import('node:path')
  const { fileURLToPath: uJ } = await import('node:url')
  const libDirJ = jJ(dJ(uJ(import.meta.url)), '..', 'lib', 'yijing')
  for (const bf of ['baselines-stock.json', 'baselines-stock-v2.json']) {
    let blJ = null
    try {
      blJ = JSON.parse(rfJ(jJ(libDirJ, bf), 'utf8'))
    } catch {}
    assert(
      blJ && blJ.meta && blJ.meta.migration && typeof blJ.meta.migration.hexagram_moves === 'number',
      `C6：${bf} 携带 meta.migration（码表迁移谱入档）`,
    )
  }
  // ⑦ C7 字段三态：legacy 显式 deprecated（保留=回滚）、v2 active；script-list/factor-prompt 打标
  const { fieldStatusOf, getBuiltinScript: gbs } = await import('../lib/yijing/checkpoints.mjs')
  const legacyFs = fieldStatusOf(gbs('motor-design'))
  assert(
    legacyFs.self === 'deprecated' && legacyFs.successor === 'motor-design-v2' &&
      legacyFs.deprecated.length === 1 && legacyFs.deprecated[0].kept_for === 'rollback' &&
      Array.isArray(legacyFs.removed),
    'C7：legacy motor-design → deprecated（successor=motor-design-v2，kept_for=rollback）',
  )
  const activeFs = fieldStatusOf(gbs('motor-design-v2'))
  assert(activeFs.self === 'active' && activeFs.deprecated.length === 0, 'C7：v2 剧本 → active（三态完备）')
  const idsC7 = ['motor-design', 'motor-design-v2', 'motor-design-async', 'motor-design-pmsm', 'stock-trend', 'stock-trend-v2', 'commercial']
  assert(
    idsC7.every((id) => {
      const s = gbs(id)
      const fs = fieldStatusOf(s)
      return fs && ['active', 'deprecated'].includes(fs.self) && Array.isArray(fs.active) && Array.isArray(fs.deprecated) && Array.isArray(fs.removed)
    }),
    'C7：全部内置剧本 field_status 三态完备',
  )
  const { runYijingFactorPrompt: fpJ } = await import('../tools/yijing/factor-prompt.mjs')
  const fpLegacy = fpJ({ matter: '测试', script: 'motor-design' })
  assert(
    fpLegacy.field_status && fpLegacy.field_status.self === 'deprecated' && fpLegacy.prompt.includes('legacy 保留'),
    'C7：factor-prompt 对 legacy 剧本打标（保留=回滚，活跃路线明示）',
  )
  const fpActive = fpJ({ matter: '测试', script: 'motor-design-v2' })
  assert(
    fpActive.field_status && fpActive.field_status.self === 'active' && !fpActive.prompt.includes('legacy 保留'),
    'C7：活跃剧本 prompt 无废弃标注（deprecated 字段不进默认打分 prompt）',
  )
}

console.log(failures === 0 ? '\nRESULT: PASS' : `\nRESULT: FAIL (${failures})`)
process.exit(failures === 0 ? 0 : 1)
