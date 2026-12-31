// baseline_migration_report.mjs — 码表版本迁移谱 CLI（C6，v0.9.10）
//
// 用法：
//   node scripts/baseline_migration_report.mjs --old <旧基线.json> --new <新基线.json> \
//        [--script stock-trend-v2|stock-trend] [--out <输出.json>]
//
// 数据源：scripts/golden_cases.json 冻结信号（54 只，离线重放，与 golden replay 同链路）。
// 输出：换卦 N 只（先天序方向分布）/ verdict 翻面 M 只 / 卦①阳数均值漂移 + 逐股明细。
// 依据（八字视频方法论）：码表更换必须可校验——「己卯年的子月只能是丙子，写成甲子月一眼可知抄错」。
// v0.9.5 重校准（JS p50 0.80→0.70）未做迁移谱记录，本脚本即该欠账的补录工具：
//   --old 取 git 历史版本（如 `git show 82ae2ed:lib/yijing/baselines-stock-v2.json > /tmp/old.json`），
//   --new 取当前基线，产出补录报告。
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildStockScript, buildCheckpointDatabase } from '../lib/yijing/checkpoints.mjs'
import { buildStockTrendV2Script } from '../lib/yijing/scripts/stock-trend-v2.mjs'
import { evaluateDeterministic } from '../lib/yijing/reviewer.mjs'
import { thresholdsFromBaselines } from '../lib/yijing/baselines.mjs'
import { computeMigration } from '../lib/yijing/baseline-migration.mjs'
import { signalsToInputs, signalsToInputsV2 } from '../adapters/stock-inputs.mjs'
import { FINE_MAP } from '../lib/yijing/subdomain-fine-map.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
const argOf = (name, dflt) => {
  const i = process.argv.indexOf(`--${name}`)
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : dflt
}
const OLD_FILE = argOf('old', null)
const NEW_FILE = argOf('new', null)
const SCRIPT_ID = argOf('script', 'stock-trend-v2')
const IS_V2 = SCRIPT_ID === 'stock-trend-v2'
const OUT_FILE = argOf('out', null)
if (!OLD_FILE || !NEW_FILE) {
  console.error('用法：node scripts/baseline_migration_report.mjs --old <旧基线.json> --new <新基线.json> [--script stock-trend-v2] [--out <输出.json>]')
  process.exit(2)
}

const script = IS_V2 ? buildStockTrendV2Script() : buildStockScript()
const db = buildCheckpointDatabase(script)
const migrationMap = script.migrated_from ? script.migrated_from.mapping : {}

console.log(`[1/2] golden_cases 冻结信号离线重放（${SCRIPT_ID} 口径）…`)
const golden = JSON.parse(readFileSync(join(HERE, 'golden_cases.json'), 'utf8'))
const rows = []
for (const c of golden.cases) {
  const built = IS_V2
    ? signalsToInputsV2(c.signals, db, migrationMap, FINE_MAP)
    : signalsToInputs(c.signals, db)
  const s = IS_V2 ? buildStockTrendV2Script() : buildStockScript()
  s.na = { domains: [], checkpoints: built.naIds }
  const r = evaluateDeterministic(s, { inputs: built.inputs })
  const scores8 = {}
  for (const d of s.domains) scores8[d.code] = r.domain_results[d.code]?.score ?? 0.5
  rows.push({ name: c.name, code: c.code, scores: scores8, verdict: r.verdict })
}
console.log(`  重放 ${rows.length} 只（verdict 分布 ${JSON.stringify(rows.reduce((m, x) => ((m[x.verdict] = (m[x.verdict] || 0) + 1), m), {}))}）`)

console.log('[2/2] 旧表/新表各解一次卦 → 迁移谱…')
const oldBl = JSON.parse(readFileSync(OLD_FILE, 'utf8'))
const newBl = JSON.parse(readFileSync(NEW_FILE, 'utf8'))
const migration = computeMigration(rows, script, thresholdsFromBaselines(oldBl, 'p50'), thresholdsFromBaselines(newBl, 'p50'), {
  fromVersion: oldBl.generated_at || null,
  toVersion: newBl.generated_at || null,
  method: `golden_cases 冻结信号（${rows.length} 只）离线重放；旧/新基线 p50 阈值表各解一次卦（先天序定方向）`,
  note: '换码表时的利簋校验：换卦数/方向分布/verdict 翻面/卦①阳数均值漂移全部可审计（C6）',
})
console.log(
  `迁移谱：换卦 ${migration.hexagram_moves}/${migration.n}（rate ${migration.move_rate}）\n` +
    `  方向分布：${JSON.stringify(migration.move_direction)}\n` +
    `  verdict 翻面：${migration.verdict_flips}（纯换表应为 0；非 0 = 引擎/信号口径同步变了，须在 CHANGELOG 声明）\n` +
    `  卦①阳数均值：${migration.yang_mean_old} → ${migration.yang_mean_new}\n` +
    `  样例：${migration.sample_moves.map((s) => `${s.name} ${s.from}(${s.from_idx})→${s.to}(${s.to_idx},${s.direction},hamming=${s.hamming})`).join('；') || '无'}`,
)
if (OUT_FILE) {
  writeFileSync(OUT_FILE, JSON.stringify({ _meta: { tool: 'baseline_migration_report.mjs', script_id: SCRIPT_ID }, migration }, null, 2), 'utf8')
  console.log(`已写入 ${OUT_FILE}`)
}
