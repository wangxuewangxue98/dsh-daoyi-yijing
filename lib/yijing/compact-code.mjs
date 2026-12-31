// compact-code.mjs — 庚帖：一行定长传输格式（C4，v0.9.10）
//
// 方法论来源（八字视频）：八个字定长好记，庚帖是人与人之间传递命造的标准数据格式。
// 插件对应：把一次推演压成一行可张贴、可 grep、可作 golden replay 二级索引的定长串：
//   DJY|<引擎版本>|<剧本id>|<verdict>|<卦名(先天序)[->变卦]>|<编码口径>|cov <覆盖率>|<内容hash前8位>
// 确定性要求：同一输入两次推演必得同一串（hash 只含确定性字段，不含时间戳/LLM 文案/授权态）。
// hash 覆盖：剧本、verdict/grade、综合分、阳率、各域分（4 位小数）、卦名/先天序/变卦 ——
//   任何影响判定链的漂移都会改变 hash；纯呈现层变化不会。

import { createHash } from 'node:crypto'
import { readEngineVersion } from './baselines.mjs'

/**
 * @param {object} result evaluate() 产物（需含 script_id/verdict/overall_score/domain_results/
 *                        inputs_coverage/hexagram{name,hex_idx,changed}）
 * @returns {string} DJY|… 定长串
 */
export function buildCompactCode(result) {
  const v = readEngineVersion()
  const hx = (result && result.hexagram) || {}
  const idx = hx.hex_idx != null ? hx.hex_idx : '?'
  const hxPart = hx.name ? `${hx.name}(${idx})` : '无卦'
  const changedPart = hx.changed ? `->${hx.changed}` : ''
  const cov = result.inputs_coverage && Number.isFinite(result.inputs_coverage.coverage)
    ? Number(result.inputs_coverage.coverage.toFixed(2))
    : 0
  const basis = String(hx.threshold_source || 'absolute(0.5)').replace(/\s+/g, '')
  const payload = {
    s: result.script_id || null,
    v: result.verdict || null,
    g: result.verdict_grade || null,
    o: result.overall_score,
    y: result.yang_ratio,
    d: result.domain_results
      ? Object.fromEntries(
          Object.entries(result.domain_results).map(([k, x]) => [k, Number(x.score.toFixed(4))]),
        )
      : null,
    hx: hx.name || null,
    hi: hx.hex_idx != null ? hx.hex_idx : null,
    ch: hx.changed || null,
  }
  const hash = createHash('sha256').update(JSON.stringify(payload)).digest('hex').slice(0, 8)
  return `DJY|v${v}|${result.script_id}|${result.verdict}|${hxPart}${changedPart}|${basis}|cov ${cov}|${hash}`
}

export default { buildCompactCode }
