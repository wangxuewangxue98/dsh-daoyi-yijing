// disclosure.mjs — 呈现层披露块（G4，v0.9.9）
//
// 历史层落地：引擎代码注释层早已写明「卦象仅作结构化表达外壳（决策辅助、非玄学预测）」，
// 但呈现层（报告/结论文案）从未向用户披露这一定位——导致「不可行却读『吉』」的措辞污染
// （tone 是《周易》卦义固定表，与 verdict 实测脱钩 ρ≈0.074）。
// 本模块提供**固定文案、可审计**的披露块，由 report.mjs / divine.mjs / 结论文案统一引用。
// ⚠ 文案为契约的一部分（CONTRACT.md 不变式 2）：改措辞须同步 scripts/verify.mjs 场景 I。

export const DISCLOSURE_CORE =
  '卦象（乾/坤/…）为结构化表达外壳，卦义判词（tone）源自《周易》卦义固定表；' +
  '决策结论（verdict/综合分）由确定性引擎独立产出，全程不读取 tone——「卦性吉凶」与「结论可行否」互不隶属。'

export const DISCLOSURE_SEQUENCE =
  '本卦↔变卦的转化谱（先天序相邻性/汉明距离）为顺序证据，非概率预测、不承诺吉凶。'

export const DISCLOSURE_SHAPE_SYNTHETIC =
  '卦象梯度偏移来自合成先验（synthetic），非实测样本学习所得；其语义边界见 shape 表 note。'

/**
 * 组装披露块（呈现层统一入口）。
 * @param {{withSequence?:boolean, shapeSource?:string|null}} opts
 * @returns {string[]} 逐行披露文案（空数组=无可披露，不占版面）
 */
export function buildDisclosure(opts = {}) {
  const lines = ['【口径披露】' + DISCLOSURE_CORE]
  if (opts.withSequence !== false) lines.push('【口径披露】' + DISCLOSURE_SEQUENCE)
  if (opts.shapeSource === 'synthetic') lines.push('【口径披露】' + DISCLOSURE_SHAPE_SYNTHETIC)
  return lines
}

// 呈现层吉凶承诺黑名单（verify 场景 I 元断言扫描用；CONTRACT.md 呈现层负面清单）
export const FORBIDDEN_PROMISE_WORDS = ['必涨', '必跌', '稳赚', '注定', '万无一失', '百战百胜', '包赚']

export default { DISCLOSURE_CORE, DISCLOSURE_SEQUENCE, DISCLOSURE_SHAPE_SYNTHETIC, buildDisclosure, FORBIDDEN_PROMISE_WORDS }
