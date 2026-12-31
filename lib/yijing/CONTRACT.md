# 道一易经引擎 · 结构不变式契约（CONTRACT）

> 版本：v0.9.9（G6，源自《先天卦图与二进制》方法论的**负结论**固化——
> 「对上的是结构，不说明做过运算」。本文件是引擎的**边界声明（负面清单）**：
> 防止后续迭代把「卦象结构化外壳」悄悄升级成「预测器」。
> `scripts/verify.mjs` 场景 I 会对本契约做存在性与呈现层元断言。

## 不变式 1 · verdict 单一裁判

**verdict / verdict_grade / overall_score / risk_level 只由 `aggregator.mjs`（确定性聚合引擎）产出，
永不读取 tone / 卦象 / 卦名 / 判词 / 转化谱。**

- `hexagram-texts.mjs` 的 `tone` 是《周易》卦义**固定表**（auspicious 30 / neutral 26 / ominous 8），
  与方案指标实测脱钩（阳数 vs 吉度 Pearson ρ≈0.074）；它**只服务解读文案**，不是诊断量。
- 诊断口径一律使用 `tone_diagnostic`（由阳数导出，`toneDiagnosticFromYang`）——
  阳数与 verdict 强单调（实测依据 `docs/核查-tone失真-v0.9.8.md`）。
- 经验断言（verify 场景 I）：全阴「坤为地」tone=auspicious 而 verdict=不可行——
  若未来任何改动使该断言失效，即违反本不变式。

## 不变式 2 · 卦象只做结构化表达

**卦象 / 变卦 / 动爻 / 转化谱（`hexagram-sequence.mjs` 的先天序索引、汉明距离、相邻性、
transit_tone / transit_jump）只做结构化表达与顺序证据，不输出概率、不承诺吉凶、不参与 verdict 链。**

- 先天序相邻 ≠ 卦义相邻；数值加一 ≠ 单爻翻转（姤 31 → 复 32：数值只加 1，六爻全翻）——
  **卦变与二进制进位是两套规则**，任何把它们混用的解读都是错的。
- 呈现层（report / divine / conclusion）必须携带披露块（`disclosure.mjs`），
  向用户明示「结构外壳 ≠ 预测内核」。

## 不变式 3 · 结构对齐 ≠ 运算等同

**任何把 hamming / 相邻性 / 先天序位置当作预测置信度、或接入 verdict 链的改动，
必须先在 golden replay（`scripts/replay_golden.mjs`）里证明不破坏 verdict 链，
并在 CHANGELOG 显式声明。**

- golden replay 快照（54 只冻结信号）是核心评分链路的回归门：
  逐股 verdict / 评分 / 卦名 / domain_scores 任一漂移都视为「核心评分变化」，
  只允许在显式声明后 `--update` 重制快照。

## 呈现层负面清单（verify 场景 I 扫描）

呈现文本（conclusion_text / 报告）**不得出现**吉凶承诺措辞：
`必涨 / 必跌 / 稳赚 / 注定 / 万无一失 / 百战百胜 / 包赚` 等——
卦义判词（《周易》原文风格）不受限，但不得与 verdict 组合成承诺句式。
