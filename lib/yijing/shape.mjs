// shape.mjs — R5「轮廓展开」(profile expansion)：域内中心化相对偏移（可选，默认关闭）
//
// 背景（坍缩根因）：域粒度输入下 `resolveValueWithOrigin` 把同一个 v_d 广播给该域全部 216 个检查点，
//   而判定式 `yinYang = [v_d >= norm_threshold(d, xi)]` 只依赖 (域, 方面)，**不含 si/ci**。
//   ⇒ 四连卦的卦②(si)/卦③(ci) 各爻桶的 (域,方面) 组成完全相同 → 阳率恒等 → 六爻同涨同跌（坍缩）。
//
// R5 改法：给每个检查点叠加一个「相对域均值的中心化偏移」shape(d, si, ci)，
//   使判定式变为 `[v_d + shape(d,si,ci) >= t(d,xi)]` → si/ci 方向产生真实分化 → 坍缩解除。
//   shape 在每个域内对 (si,ci) 做中心化（Σ=0），故域内**均值**不变。
//
// ⚠ 诚实边界：中心化保的是「值的均值」，而卦①用的是 **阳率**（aggregator 加权 factor），
//   阳率是阶跃函数（Jensen 不等式），故贴线域的卦① 仍可能翻转 —— 由 test_motor_collapse 实测约束。
//
// 零回归保证：opts.reshape !== true 时 `loadShape` 不被调用 / 返回 null → 偏移恒为 0 → 行为逐位不变。

import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const DIR = dirname(fileURLToPath(import.meta.url))

// 剧本 → shape 文件。motor-design 三套（v2/async/pmsm）共用 6 域骨架与 (域,si,ci) 键，
// 故共用同一张形状表；未注册剧本 → null（零回归）。
const SHAPE_FILES = {
  'motor-design-v2': 'shape-motor-v2.json',
  'motor-design-async': 'shape-motor-v2.json',
  'motor-design-pmsm': 'shape-motor-v2.json',
}

const cache = new Map()

/**
 * 加载剧本的 shape 表。
 * @returns {{map: Map<string, number>, meta: object} | null} 无表/解析失败 → null（偏移 0）
 */
export function loadShape(scriptId) {
  const file = SHAPE_FILES[scriptId]
  if (!file) return null
  if (cache.has(file)) return cache.get(file)
  const p = join(DIR, file)
  if (!existsSync(p)) {
    cache.set(file, null)
    return null
  }
  try {
    const raw = JSON.parse(readFileSync(p, 'utf8'))
    const entries = raw && raw.entries
    if (!entries || typeof entries !== 'object') {
      cache.set(file, null)
      return null
    }
    const map = new Map()
    for (const [k, v] of Object.entries(entries)) {
      if (typeof v === 'number' && Number.isFinite(v)) map.set(k, v)
    }
    const out = {
      map,
      meta: {
        script_family: raw.script_family || null,
        source: raw.source || 'unknown',
        seed: raw.seed ?? null,
        amplitude: raw.amplitude ?? null,
        centering: raw.centering || null,
        entries: map.size,
        note: raw.note || null,
      },
    }
    cache.set(file, out)
    return out
  } catch {
    cache.set(file, null)
    return null
  }
}

/**
 * 检查点 → shape 偏移。键 = id 前 6 位（域 2 位 + 分域位 2 + 子域位 2），
 * 覆盖该 (域, si, ci) 下的全部 6 个方面（xi），与 norm_threshold 的 (域, xi) 依赖正交。
 */
export function shapeOf(shape, cp) {
  if (!shape || !shape.map) return 0
  const id = cp && cp.id != null ? String(cp.id) : ''
  if (id.length < 6) return 0
  const v = shape.map.get(id.slice(0, 6))
  return typeof v === 'number' && Number.isFinite(v) ? v : 0
}
