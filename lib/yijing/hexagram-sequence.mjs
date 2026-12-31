// hexagram-sequence.mjs — 边界层「本卦→变卦」转化谱（G1/G5，v0.9.9）
//
// 方法论边界（附件《先天卦图与二进制》钉死的负结论）：
//   数值加一 ≠ 单爻翻转 —— 姤(31) + 1 = 复(32)，数值只加 1，六爻却全翻；
//   卦怎么变要看「哪一爻会动」，与二进制进位是**两套规则**。
// 此前「变卦」只是 movingYao 翻 1 爻得到的静态外壳（changed.name），
// 没有任何「本卦→变卦」的序关系建模。本模块把它升级为**可审计的顺序证据**：
//   · hammingOfYaos        两卦汉明距离（姤→复=6 全翻；坤→剥=1 翻）
//   · isAdjacentInHexOrder 先天序相邻性（剥/复、姤/复 型相邻）
//   · allYaoFlipSpectrum   全量单爻翻转谱（每一爻动后的去向与先天序位移）
//   · resolveHexagramSequence 主入口：{from_idx,to_idx,direction,adjacent,hamming,
//                             flipped_yaos,spectrum,transit_tone,transit_jump}
//
// ⚠ 不变式（lib/yijing/CONTRACT.md 不变式 2）：
//   本模块全部输出只做结构化表达与顺序证据，不输出概率、不承诺吉凶、不参与 verdict 链。
//   transit_tone / transit_jump 仅诊断记录（G5），供「版本迭代虚化」类审计统计使用。
//
// 零回归：纯新增模块；不改动 resolveHexagram / movingYao 既有行为（movingYao 保留作
// 「最显著单爻」口径，与本模块的「完整转化谱」并存、语义分离）。

import { hexNameFromYaos, hexIndexFromYaos } from './hexagram.mjs'
import { getHexagramText } from './hexagram-texts.mjs'

/** 两卦（6 爻 0/1 数组）汉明距离：不同爻数。姤→复=6（全翻），坤→剥=1（顶爻动）。 */
export function hammingOfYaos(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== 6 || b.length !== 6) return null
  let d = 0
  for (let i = 0; i < 6; i++) if ((a[i] ? 1 : 0) !== (b[i] ? 1 : 0)) d++
  return d
}

/** 先天序相邻性：两卦在 64 卦先天序（乾=63 … 坤=0）里是否紧邻（|Δ|=1）。 */
export function isAdjacentInHexOrder(fromIdx, toIdx) {
  return Number.isInteger(fromIdx) && Number.isInteger(toIdx) && Math.abs(fromIdx - toIdx) === 1
}

/**
 * 全量单爻翻转谱（G1）：对 6 爻逐一翻转，给出每爻动后的卦名、先天序位置与位移量。
 * 与 movingYao（只取「距 0.5 最远」的最显著单爻）并存、语义分离：
 *   movingYao 回答「最会动的是哪一爻」，spectrum 回答「每一爻动了会去哪」。
 * @returns {Array<{yaoIndex:number, name:string, hex_idx:number, delta:number, adjacent:boolean}>}
 */
export function allYaoFlipSpectrum(yaos) {
  if (!Array.isArray(yaos) || yaos.length !== 6) return []
  const fromIdx = hexIndexFromYaos(yaos)
  return yaos.map((_, i) => {
    const f = yaos.slice()
    f[i] ^= 1
    const idx = hexIndexFromYaos(f)
    return {
      yaoIndex: i,
      name: hexNameFromYaos(f),
      hex_idx: idx,
      delta: idx - fromIdx, // 翻初爻位移 ±32、上爻 ±1 —— 天然演示「数值加一 ≠ 单爻翻转」
      adjacent: isAdjacentInHexOrder(fromIdx, idx),
    }
  })
}

/**
 * 主入口：本卦 → 变卦 转化谱。
 * @param {number[]} yaos 本卦 6 爻（0/1，索引 0=初爻）
 * @param {{code:string, yaoIndex:number}|null} moving movingYao 结果（无动爻传 null）
 * @returns {{
 *   from_idx:number, to_idx:number|null, to_name:string|null,
 *   direction:'up'|'down'|'jump'|null, adjacent:boolean|null, hamming:number|null,
 *   flipped_yaos:number[], spectrum:Array,
 *   transit_tone:{from:string,to:string,flip:boolean}|null,
 *   transit_jump:boolean|null, note:string
 * }}
 *   - direction：相邻时 up/down（先天序增/减），非相邻 jump（「数值跳变、爻动有限」的不连续转化）
 *   - transit_tone：本卦→变卦卦义迁移（诊断量，不进 verdict；G5）
 *   - transit_jump：先天序跳变标注（诊断量；单爻翻转位移 2^k，k>0 即跳变——
 *     提示「转化不连续」，对应视频「数字只加 1 却六爻全翻」的镜像情形）
 */
export function resolveHexagramSequence(yaos, moving) {
  if (!Array.isArray(yaos) || yaos.length !== 6) return null
  const fromName = hexNameFromYaos(yaos)
  const fromIdx = hexIndexFromYaos(yaos)
  if (!moving || moving.yaoIndex == null || moving.yaoIndex < 0 || moving.yaoIndex > 5) {
    return {
      from_idx: fromIdx,
      to_idx: null,
      to_name: null,
      direction: null,
      adjacent: null,
      hamming: null,
      flipped_yaos: [],
      spectrum: allYaoFlipSpectrum(yaos),
      transit_tone: null,
      transit_jump: null,
      note: '无动爻（六爻无显著域）——转化谱仅给全量单爻翻转谱',
    }
  }
  const flipped = yaos.slice()
  flipped[moving.yaoIndex] ^= 1
  const toName = hexNameFromYaos(flipped)
  const toIdx = hexIndexFromYaos(flipped)
  const adjacent = isAdjacentInHexOrder(fromIdx, toIdx)
  const fromTone = getHexagramText(fromName).tone
  const toTone = getHexagramText(toName).tone
  return {
    from_idx: fromIdx,
    to_idx: toIdx,
    to_name: toName,
    direction: adjacent ? (toIdx > fromIdx ? 'up' : 'down') : 'jump',
    adjacent,
    hamming: hammingOfYaos(yaos, flipped),
    flipped_yaos: [moving.yaoIndex],
    spectrum: allYaoFlipSpectrum(yaos),
    transit_tone: { from: fromTone, to: toTone, flip: fromTone !== toTone },
    transit_jump: !adjacent,
    note: adjacent
      ? `本卦→变卦先天序相邻（${fromIdx}↔${toIdx}）：单爻翻转且序位连续`
      : `本卦→变卦先天序跳变（${fromIdx}→${toIdx}，位移 ${toIdx - fromIdx}）：单爻翻转但序位不连续——卦变与数值序是两套规则（顺序证据，非预测）`,
  }
}

export default { hammingOfYaos, isAdjacentInHexOrder, allYaoFlipSpectrum, resolveHexagramSequence }
