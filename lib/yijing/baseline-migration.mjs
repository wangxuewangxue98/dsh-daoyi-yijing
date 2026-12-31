// baseline-migration.mjs — 码表版本迁移谱（C6，v0.9.10）
//
// 方法论来源（八字视频）：「己卯年的子月只能是丙子，写成甲子月一眼可知抄错」——
//   码表更换必须可校验。插件对应：基线（阈值码表）重校准 = 换码表，
//   必须回答「多少只换卦、往哪个方向换、verdict 有没有翻、卦①阳数均值漂移多少」。
// 欠账背景：v0.9.5 重校准（JS p50 0.80→0.70）未做迁移谱记录——本模块即「换码表时的利簋校验」。
// 使用方：
//   - scripts/calibrate_stock_baselines.mjs：重校准时自动产出 meta.migration（旧表→新表）
//   - scripts/baseline_migration_report.mjs：对任意两表（如 git 历史版本）出迁移谱报告
// 纯函数、零网络：rows 由调用方重放得出（golden_cases 冻结信号或校准样本均可）。

import { resolveHexagramForScript } from './hexagram.mjs'
import { hexagramIndexOf } from './hexagram.mjs'

const r4 = (x) => (Number.isFinite(x) ? Number(Number(x).toFixed(4)) : null)

/**
 * @param {Array<{name:string, code:string, scores:Record<string,number>, verdict?:string}>} rows
 *   每行一次推演的 8 宫分（+ 可选 verdict；verdict 与阈值表无关，纯换表时应为 0 翻面）
 * @param {object} script 剧本对象（resolveHexagramForScript 用）
 * @param {Record<string,number>|null} oldThresholds 旧表 p50 阈值（null → 绝对 0.5）
 * @param {Record<string,number>|null} newThresholds 新表 p50 阈值
 * @param {{fromVersion?:string, toVersion?:string, method?:string, note?:string}} [meta]
 */
export function computeMigration(rows, script, oldThresholds, newThresholds, meta = {}) {
  let moves = 0
  const direction = { up: 0, down: 0, same_idx_flip: 0 }
  let verdictFlips = 0
  let yangSumOld = 0
  let yangSumNew = 0
  const samples = []
  for (const row of rows || []) {
    const scores = Object.fromEntries(
      Object.entries(row.scores || {}).map(([k, v]) => [k, typeof v === 'number' ? v : 0]),
    )
    const oldHx = resolveHexagramForScript(scores, script, oldThresholds || null)
    const newHx = resolveHexagramForScript(scores, script, newThresholds || null)
    const yangOld = oldHx.yaos.reduce((a, b) => a + b, 0)
    const yangNew = newHx.yaos.reduce((a, b) => a + b, 0)
    yangSumOld += yangOld
    yangSumNew += yangNew
    if (meta.compareVerdicts !== false && row.verdict != null && row.prevVerdict != null && row.verdict !== row.prevVerdict) {
      verdictFlips++
    }
    if (oldHx.name !== newHx.name) {
      moves++
      const fromIdx = hexagramIndexOf(oldHx.name)
      const toIdx = hexagramIndexOf(newHx.name)
      const hamming = oldHx.yaos.reduce((a, b, i) => a + (b !== newHx.yaos[i] ? 1 : 0), 0)
      const dir = toIdx > fromIdx ? 'up' : toIdx < fromIdx ? 'down' : 'same_idx_flip'
      direction[dir] = (direction[dir] || 0) + 1
      if (samples.length < 12) {
        samples.push({
          name: row.name,
          code: row.code ?? null,
          from: oldHx.name,
          to: newHx.name,
          from_idx: fromIdx,
          to_idx: toIdx,
          direction: dir,
          hamming,
        })
      }
    }
  }
  const n = (rows || []).length
  return {
    from_version: meta.fromVersion ?? null,
    to_version: meta.toVersion ?? null,
    method: meta.method || 'p50 阈值表更换；同一批输入在旧/新表下各解一次卦（hexagramIndexOf 先天序定方向）',
    n,
    hexagram_moves: moves,
    move_rate: n ? r4(moves / n) : null,
    move_direction: direction,
    verdict_flips: verdictFlips,
    yang_mean_old: n ? r4(yangSumOld / n) : null,
    yang_mean_new: n ? r4(yangSumNew / n) : null,
    sample_moves: samples,
    note:
      meta.note ||
      '迁移谱 = 换码表时的利簋校验：换卦数/方向分布/verdict 翻面/卦①阳数均值漂移全部可审计（C6）',
  }
}

export default { computeMigration }
