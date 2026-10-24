// 取收费档（四维全开）四连卦真实 yaos，并渲染爻象 HTML —— R5 关闭 vs 开启 对照版。
// 输入为「域级广播值」（origin='domain'），复现 v0.9.8 实测卦名。
import { evaluate } from '../lib/yijing/reviewer.mjs'
import asyncScript from '../lib/yijing/scripts/motor-design-async.mjs'
import pmsmScript from '../lib/yijing/scripts/motor-design-pmsm.mjs'

const DOMAINS = ['EM', 'TH', 'ME', 'MT', 'EC', 'CM']
const ASPECTS = ['达标性', '裕度', '趋势', '确定性', '安全边际', '代价']

// 显式用例：每个 (type, 档) 各自的域级输入 [EM,TH,ME,MT,EC,CM]
const CASES = [
  { type: 'async', key: '优等', tag: '优等（六域俱优 0.95）', V: [0.95, 0.95, 0.95, 0.95, 0.95, 0.95] },
  { type: 'pmsm', key: '优等', tag: '优等（六域俱优 0.95）', V: [0.95, 0.95, 0.95, 0.95, 0.95, 0.95] },
  { type: 'async', key: '中等', tag: '中等（EM/TH/ME/MT/EC 0.72/0.70/0.68/0.66/0.62，CM 0.40）', V: [0.72, 0.70, 0.68, 0.66, 0.62, 0.40] },
  { type: 'pmsm', key: '中等', tag: '中等（EM/TH/ME/MT/EC 0.72/0.70/0.68/0.66/0.62，CM 0.40）', V: [0.72, 0.70, 0.68, 0.66, 0.62, 0.40] },
  { type: 'async', key: '偏差', tag: '偏差·异步（EM/TH/ME 0.52，MT/EC/CM 0.30）', V: [0.52, 0.52, 0.52, 0.30, 0.30, 0.30] },
  { type: 'pmsm', key: '偏差', tag: '偏差·永磁（EM/ME/EC 0.58，TH 0.63，MT/CM 0.40）', V: [0.58, 0.63, 0.58, 0.40, 0.58, 0.40] },
  // 临界档：域值贴近 norm_threshold，是 R5 解坍缩效果最直观的区间
  { type: 'async', key: '临界', tag: '临界（域值贴近阈值 0.62/0.58/0.66/0.54/0.60/0.50）', V: [0.62, 0.58, 0.66, 0.54, 0.60, 0.50] },
  { type: 'pmsm', key: '临界', tag: '临界（域值贴近阈值 0.62/0.58/0.66/0.54/0.60/0.50）', V: [0.62, 0.58, 0.66, 0.54, 0.60, 0.50] },
]

function makeInputs(V) {
  const o = {}
  DOMAINS.forEach((d, i) => { o[d] = V[i] })
  return o
}

const HEX_LABELS = { di: DOMAINS, si: ['位1', '位2', '位3', '位4', '位5', '位6'], ci: ['位1', '位2', '位3', '位4', '位5', '位6'], xi: ASPECTS }
const HEX_TITLES = { di: '卦① 域卦', si: '卦② 分域卦', ci: '卦③ 子域卦', xi: '卦④ 爻位卦' }

// 坍缩判据：非域卦/非爻位卦却落在乾/坤两极（六爻同态）
function isCollapsed(h, dim) {
  return (h.name === '乾' || h.name === '坤') && dim !== 'di' && dim !== 'xi'
}

function dataHTML(hexes) {
  let s = '<div class="quad">'
  for (const dim of ['di', 'si', 'ci', 'xi']) {
    const h = hexes[dim]
    const labels = HEX_LABELS[dim]
    let lines = ''
    for (let i = 5; i >= 0; i--) {
      const y = h.yaos[i]
      const lab = labels[i]
      const val = (h.groups[i] && h.groups[i].value != null) ? h.groups[i].value.toFixed(3) : '—'
      const yao = y === 1 ? '<div class="yao yang"></div>' : '<div class="yao yin"><span></span><span></span></div>'
      lines += `<div class="row"><div class="lab">${lab}</div>${yao}<div class="val">${val}</div></div>`
    }
    const badge = isCollapsed(h, dim) ? '<span class="badge collapse">坍缩</span>' : ''
    s += `<div class="gua"><div class="gua-head">${HEX_TITLES[dim]} <span class="name">${h.name}</span> <span class="ratio">阳率${(h.yang_ratio * 100).toFixed(0)}%</span> ${badge}</div>${lines}</div>`
  }
  s += '</div>'
  return s
}

async function main() {
  const out = []
  for (const c of CASES) {
    const script = c.type === 'async' ? asyncScript : pmsmScript
    const inputs = makeInputs(c.V)
    const rOff = await evaluate(`测试·${c.key}`, script, { inputs })
    const rOn = await evaluate(`测试·${c.key}`, script, { inputs, reshape: true })
    out.push({
      type: c.type, scenarioTag: c.tag, key: c.key,
      verdictOff: rOff.verdict, scoreOff: Number((rOff.overall_score ?? 0).toFixed(3)),
      verdictOn: rOn.verdict, scoreOn: Number((rOn.overall_score ?? 0).toFixed(3)),
      hexesOff: { di: rOff.quad_hexagram.hexes.hex_di, si: rOff.quad_hexagram.hexes.hex_si, ci: rOff.quad_hexagram.hexes.hex_ci, xi: rOff.quad_hexagram.hexes.hex_xi },
      hexesOn: { di: rOn.quad_hexagram.hexes.hex_di, si: rOn.quad_hexagram.hexes.hex_si, ci: rOn.quad_hexagram.hexes.hex_ci, xi: rOn.quad_hexagram.hexes.hex_xi },
    })
  }

  let cards = ''
  for (const c of out) {
    const nOff = ['si', 'ci'].filter((d) => isCollapsed(c.hexesOff[d], d)).length
    const nOn = ['si', 'ci'].filter((d) => isCollapsed(c.hexesOn[d], d)).length
    cards += `
      <div class="card">
        <div class="card-head">
          <span class="tag">${c.type === 'async' ? '异步电动机' : '永磁同步'}</span>
          <span class="scen">${c.key} · ${c.scenarioTag}</span>
          <span class="verdict ${c.verdictOff.includes('可行') ? 'ok' : 'no'}">${c.verdictOff}</span>
        </div>
        <div class="mode"><span class="mode-tag off">R5 关闭（现状）</span>${['si','ci'].map(d=>`${HEX_TITLES[d]} ${c.hexesOff[d].name}`).join(' · ')}</div>
        ${dataHTML(c.hexesOff)}
        <div class="mode"><span class="mode-tag on">R5 开启（合成 shape 先验 amp=0.12）</span>${['si','ci'].map(d=>`${HEX_TITLES[d]} ${c.hexesOn[d].name}`).join(' · ')}</div>
        ${dataHTML(c.hexesOn)}
        <div class="delta">卦②③ 坍缩数：${nOff} → ${nOn}${nOn < nOff ? ' <span class="good">✓ 解坍缩</span>' : (nOn > nOff ? ' <span class="bad">✗ 增多</span>' : ' （无变化）')} · verdict ${c.verdictOff}→${c.verdictOn} · score ${c.scoreOff}→${c.scoreOn}</div>
      </div>`
  }

  const html = `<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>收费档四连卦爻象 · R5 解坍缩对照 · v0.9.8</title>
<style>
  :root{ --bg:#f6f7f9; --card:#fff; --ink:#1f2329; --mut:#6b7280; --line:#e5e7eb; --yang:#c0392b; --yin:#2c3e50; }
  *{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--ink);font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;padding:28px}
  h1{font-size:20px;margin:0 0 4px}
  .sub{color:var(--mut);font-size:13px;margin-bottom:18px}
  .grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
  @media(max-width:980px){.grid{grid-template-columns:1fr}}
  .card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px 16px;box-shadow:0 1px 3px rgba(0,0,0,.04)}
  .card-head{display:flex;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap}
  .tag{background:#eef2ff;color:#3730a3;border-radius:6px;padding:2px 8px;font-size:12px}
  .scen{font-size:12px;color:var(--ink);font-weight:600}
  .verdict{margin-left:auto;font-size:12px;padding:2px 8px;border-radius:6px}
  .verdict.ok{background:#e7f6ec;color:#137333}
  .verdict.no{background:#fdecea;color:#b3261e}
  .mode{margin:10px 0 6px;font-size:12px;color:var(--mut);display:flex;align-items:center;gap:8px;flex-wrap:wrap}
  .mode-tag{border-radius:6px;padding:2px 8px;font-size:11px;font-weight:700}
  .mode-tag.off{background:#f1f3f5;color:#495057}
  .mode-tag.on{background:#e7f0ff;color:#1a56db}
  .quad{display:flex;gap:12px;justify-content:space-between}
  .gua{flex:1;min-width:0}
  .gua-head{font-size:11px;color:var(--mut);margin-bottom:6px;display:flex;align-items:center;gap:4px;flex-wrap:wrap}
  .gua-head .name{color:var(--ink);font-weight:700;font-size:13px}
  .gua-head .ratio{color:#9aa0a6}
  .badge.collapse{background:#fff4e5;color:#b26a00;border-radius:4px;padding:1px 5px;font-size:10px}
  .row{display:flex;align-items:center;gap:6px;margin:3px 0}
  .lab{width:54px;font-size:11px;color:var(--mut);text-align:right;flex:none}
  .val{width:46px;font-size:11px;color:#9aa0a6;text-align:left;flex:none}
  .yao{height:9px;border-radius:2px;flex:1}
  .yao.yang{background:var(--yang);border:1px solid #a93226}
  .yao.yin{background:transparent;border:none;display:flex;gap:6px}
  .yao.yin span{flex:1;height:9px;background:var(--yin);border:1px solid #1f2d3d;border-radius:2px}
  .delta{margin-top:10px;padding-top:8px;border-top:1px dashed var(--line);font-size:11px;color:var(--mut)}
  .delta .good{color:#137333;font-weight:700}
  .delta .bad{color:#b3261e;font-weight:700}
  .note{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px 18px;margin-top:18px;font-size:13px;line-height:1.7}
  .note b{color:#b3261e}
  .legend{display:flex;gap:18px;font-size:12px;color:var(--mut);margin:6px 0 18px}
  .legend .sw{display:inline-block;width:26px;height:9px;border-radius:2px;vertical-align:middle;margin-right:5px}
</style></head>
<body>
  <h1>电机评审 · 收费档（四维全开）四连卦爻象 —— R5 解坍缩对照</h1>
  <div class="sub">剧本：motor-design-async / motor-design-pmsm（v0.9.8）· 口径：默认 absolute 0.5 · 爻序：初爻在下、上爻在上</div>
  <div class="legend">
    <span><span class="sw" style="background:#c0392b"></span>阳爻（达标 / 过阈）</span>
    <span><span class="sw" style="background:#2c3e50"></span>阴爻（未达标 / 触阈）</span>
  </div>
  <div class="grid">${cards}</div>
  <div class="note">
    <b>读图要点：</b><br>
    ① <b>卦① 域卦</b>：六域（EM/TH/ME/MT/EC/CM）阳率，携带"短板在哪"，R5 前后基本不变（中心化约束起效）。<br>
    ② <b>卦④ 爻位卦</b>：六方面（达标性→代价，阈值逐级加严），随方案变化明显，是真正分化的第四维。<b>R5 开启后其 ρ 会上升（已知代价）</b>——shape 对阶跃的平滑化抬升了共模响应。<br>
    ③ <b>卦② 分域卦 / 卦③ 子域卦</b>：R5 关闭时标记 <b>坍缩</b>（分组轴不含域/方面信息 → 六爻恒阳或恒阴）。R5 开启后开始出现中间态卦（不再是纯乾/坤）。<br>
    ④ <b>样本集量化</b>（n=200，test:collapse）：卦③ 卦种 5→24、熵 1.165→2.454 bits；卦② 卦种 20→23、熵 2.56→2.823；四卦总熵 11.67→13.10 bits（信息再分配，非净损失）。<br>
    ⑤ <b>诚实披露</b>：本图所用 shape 为<b>合成先验</b>（确定性伪随机 + 域内中心化），<b>非工程数据、非真实样本所学</b>；真实语义须由参照样本学习后替换。生产默认 <b>reshape 关闭</b>（零回归）。
  </div>
</body></html>`

  const fs = await import('node:fs')
  const path = await import('node:path')
  const outPath = path.resolve(process.cwd(), 'docs/收费档四连卦爻象-R5对照.html')
  fs.writeFileSync(outPath, html, 'utf8')
  for (const c of out) {
    const o = c.hexesOff, n = c.hexesOn
    console.log(`${c.type}/${c.key} | ${c.verdictOff}`)
    console.log(`   OFF ①${o.di.name} ②${o.si.name}${isCollapsed(o.si,'si')?'[坍缩]':''} ③${o.ci.name}${isCollapsed(o.ci,'ci')?'[坍缩]':''} ④${o.xi.name}`)
    console.log(`   ON  ①${n.di.name} ②${n.si.name}${isCollapsed(n.si,'si')?'[坍缩]':''} ③${n.ci.name}${isCollapsed(n.ci,'ci')?'[坍缩]':''} ④${n.xi.name}  | verdict ${c.verdictOn} score ${c.scoreOn}`)
  }
  console.log('HTML written:', outPath)
}

main().catch((e) => { console.error(e); process.exit(1) })
