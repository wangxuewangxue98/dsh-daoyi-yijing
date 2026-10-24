// 测试：电机评审按类型细分的两套 1296 剧本（motor-design-async / motor-design-pmsm）
// 覆盖：计数/结构/id 形态/引擎兼容/电机类型口径正确性/四卦解析。

import q from '../lib/yijing/quad-hexagram.mjs'
import asyncScript from '../lib/yijing/scripts/motor-design-async.mjs'
import pmsmScript from '../lib/yijing/scripts/motor-design-pmsm.mjs'

let pass = 0
let fail = 0
function ok(cond, msg) {
  if (cond) { pass++; console.log('  ✓', msg) }
  else { fail++; console.log('  ✗', msg) }
}

function load(s) { return s.default || s }

function allChecks(s) {
  const out = []
  for (const d of s.domains) for (const sd of d.subdomains) for (const c of sd.checks) out.push({ d, sd, c })
  return out
}
function subNames(s) { return s.domains.flatMap(d => d.subdomains.map(sd => sd.name)) }
function checkNames(s) { return allChecks(s).map(x => x.c.name) }

const RE = /^[A-Za-z]{2}\d{6}$/

function testScript(s, type) {
  const all = allChecks(s)
  console.log(`\n[${s.script_id}] motor_type=${s.motor_type}`)
  ok(s.motor_type === type, `motor_type 字段 = ${type}`)
  ok(all.length === 1296, `检查点总数 = 1296（实际 ${all.length}）`)
  ok(s.domains.length === 6, `一级域 = 6`)
  ok(s.domains.every(d => d.subdomains.length === 6), `每域 6 分域`)
  ok(s.domains.every(d => d.subdomains.every(sd => sd.checks.length === 36)), `每分域 6×6=36（6 检查×6 方面）`)

  // id 形态 + 引擎兼容
  let idOk = true
  let parseOk = true
  for (const { c } of all) {
    if (!RE.test(c.id)) idOk = false
    const pr = q.parseCp(c.id)
    if (!(pr.di && pr.si >= 1 && pr.si <= 6 && pr.ci >= 1 && pr.ci <= 6 && pr.xi >= 1 && pr.xi <= 6)) parseOk = false
    if (q.structureModeOf(c.id) !== 'v2') parseOk = false
  }
  ok(idOk, '全部 id 匹配 /^[A-Za-z]{2}\\d{6}$/')
  ok(parseOk, '四卦解析有效且 structureModeOf=“v2”')

  // 六方面轴4 完整（每基格 6 爻：达标性/裕度/趋势/确定性/安全边际/代价）
  const aspects = s.aspect_plan.aspects.map(a => a.key)
  ok(JSON.stringify(aspects) === JSON.stringify(['达标性', '裕度', '趋势', '确定性', '安全边际', '代价']), '轴4 = 六方面')
  ok(all.every(x => x.c.aspect_xi >= 1 && x.c.aspect_xi <= 6), 'aspect_xi ∈ 1..6')
  // 基格数 = 216（每基格 6 爻）
  const baseKeys = new Set(all.map(x => x.c.id.slice(0, 6)))
  ok(baseKeys.size === 216, `基格(前6位去重) = 216（实际 ${baseKeys.size}）`)

  // is_strong 仅 xi=01
  ok(all.every(x => (x.c.is_strong ? x.c.aspect_xi === 1 : true)), 'is_strong 仅 xi=01')

  // norm_threshold 随方面分化（破坍缩的基础）
  const ntByXi = {}
  for (const { c } of all) { (ntByXi[c.aspect_xi] ||= new Set()).add(c.norm_threshold) }
  ok(Object.keys(ntByXi).length === 6, 'norm_threshold 在 6 个方面均有取值')
}

// ── 异步：必须含转子导条/转差率，无永磁/退磁/磁体寿命 ──
testScript(load(asyncScript), 'async')
{
  const s = load(asyncScript)
  const subs = subNames(s)
  const checks = checkNames(s)
  console.log('\n[异步 口径校验]')
  ok(subs.some(n => n.includes('转子导条')), '分域含“转子导条”（异步材料首项）')
  ok(subs.some(n => n.includes('转子参数与功率因数')), 'EM06 = 转子参数与功率因数')
  ok(checks.some(n => n.includes('转差率')), '检查含“额定转差率”')
  ok(!checks.some(n => n.includes('永磁')), '无永磁相关检查')
  ok(!checks.some(n => n.includes('退磁')), '无退磁检查')
  ok(!checks.some(n => n.includes('磁体寿命')), '无“磁体寿命”检查（异步无磁体）')
}

// ── 永磁：必须含永磁体/磁钢工作点/退磁/磁体寿命，无转子导条/转差率 ──
testScript(load(pmsmScript), 'pmsm')
{
  const s = load(pmsmScript)
  const subs = subNames(s)
  const checks = checkNames(s)
  console.log('\n[永磁 口径校验]')
  ok(subs.some(n => n.includes('永磁体')), '分域含“永磁体”（永磁材料首项）')
  ok(subs.some(n => n.includes('磁钢工作点')), 'EM06 = 磁钢工作点与功率因数')
  ok(checks.some(n => n.includes('不可逆退磁裕度')), '检查含“不可逆退磁裕度”')
  ok(checks.some(n => n.includes('磁体寿命')), '检查含“磁体寿命”')
  ok(!subs.some(n => n.includes('转子导条')), '无“转子导条”分域（永磁无导条）')
  ok(!checks.some(n => n.includes('转差率')), '无“转差率”检查（永磁无转差）')
}

console.log(`\n==== 电机类型细分测试：PASS ${pass} / FAIL ${fail} ====`)
process.exit(fail === 0 ? 0 : 1)
