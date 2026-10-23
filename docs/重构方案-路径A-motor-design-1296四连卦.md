# 路径 A 重构方案草稿：motor-design 重编码为 6⁴ 四连卦剧本

> 状态：**草稿（仅方案，未改程序）**
> 触发：用户确认「就路径 A 出一份重构方案草稿」——目标 = 让收费/plus 档在 motor-design 上也能解锁「四维 6⁴=1296」研判（与 stock-trend-v2 一致）。
> 关联文档：`docs/商业化三档授权与管理端方案-暂定.md` §2.3（维度门控表）、`CHANGELOG.md` 0.9.4。

---

## 0. 一句话结论

路径 A **可行**，但本质是**一次 taxonomy 重新归桶**，不是给 `EM01C01` 改个 id 那么简单。

原因（代码证据）：`lib/yijing/quad-hexagram.mjs:38` 的 `structureModeOf(id)` 只认两种形态——
- 8 位 `/^[A-Za-z]{2}\d{6}$/` → `'v2'`（1296 四层）
- 6 位 `/^[A-Za-z]{2}\d{4}$/` → `'legacy'`（384 三层）
- 其它（含 motor-design 现在的 7 位 `EM01C01`）→ **`null` → 返回 `null`**（诚实降级，不出退化卦）。

而 `groupByDimension`（同文件 123-181 行）对 v2 模式要求 **di/si/ci/xi 四个轴各恰好 6 桶**：
- `di`（卦①域卦）用 `hexOrderOf(script).order` —— 只取前 6 个域；
- `si/xi` 固定 `[1..6]`；
- `ci`（position 口径）固定 `[1..6]`。

所以：**motor-design 的 8 域 / 8 子域必须折叠成 6**，否则多出的 2 域 / 2 子域在四卦里被静默丢弃（只参与 verdict 聚合，不出现在任何卦）。这正是「不能直接 384→1296」的工程根因。

---

## 1. 当前状态（已核实）

| 项 | 值 | 来源 |
|---|---|---|
| 结构 | 8 域 × 8 子域 × 6 检查 = **384 爻** | `scripts/motor-design.mjs:6` 自述 |
| 8 域 | EM 电磁 / TH 热管理 / ME 机械 / MT 材料 / EF 电气控制 / COST 成本 / MANU 制造 / RELIAB 可靠 | grep `"code":` 全文件 |
| 活跃 / NA | **226 / 158**（NA = COST+MANU 整域 2×8×6=96 + 62 个单点 EF 项） | `scripts/verify.mjs` 场景 D |
| 覆盖率 | 226/384 ≈ **58.85%** | 同上 |
| 三才 | tian=[EM,EF,RELIAB] / di=[ME,TH,MANU] / ren=[MT,COST] | `motor-design.mjs:4994` `sancai_mapping` |
| 强关联否决 | 每子域首项 `is_strong:true`（约 64 项）+ 若干单点强项 | 各 `checks[].is_strong` |
| 当下 quad | **恒为 `null`**（`EM01C01` 7 位 → `structureModeOf` 返回 null） | `quad-hexagram.mjs:212` 注释点名 |

**关键事实**：免费与收费用户今天看到的 motor-design **完全相同**（都是 384 清单裁决，无四连卦差异）。这正是商业方案 §2.3「免费三维 / 收费四维」在 motor-design 上「失效」的原因。

---

## 2. 目标状态（路径 A 后）

motor-design 变成 **v2 四连卦剧本**（id 8 位），既有 `compactQuad` 门控自动生效（`tools/yijing/divine.mjs:551`，`maxQuadHexes(free)=3 / full+plus=4`）：

| 档位 | 看到的四卦 | 组合空间 | 说明 |
|---|---|---|---|
| 免费用户 | 卦①域卦 + 卦②分域卦 + 卦③业务族卦（**隐藏卦④爻位卦**） | 6³ = **216** | 三维研判 |
| 收费用户 / plus | 全部四卦（含卦④爻位卦 = 第四维） | 6⁴ = **1296** | 四维研判 |

> ⚠️ 注意：`6⁴=1296` 指的是**四卦组合空间**（档位门控的维度），与「剧本有多少个检查点」是两个独立量。剧本检查点可以是 ≤1296 的任意数（部分格空/NA 均可），只要四个**轴各 6 值**即可。

---

## 3. 核心设计决策：6×6×6×6 归桶

v2 四轴语义（对齐 `stock-trend-v2.mjs:3-4`）：

| 轴 | 占位 | 取值 | motor-design 映射 |
|---|---|---|---|
| di（域卦） | id[0:2] | 2 字母域码 | **6 个顶层域**（8→6 折叠） |
| si（分域卦） | id[2:4] | 01-06 | **6 个子域**（8→6 折叠） |
| ci（子域卦） | id[4:6] | 01-06 | 原每子域的 **6 个检查点** |
| xi（爻位卦 / 第四维） | id[6:8] | 01-06 | **新增第 4 轴**（工况 / 验证视角） |

网格总量 = 6×6×6×6 = **1296 格**。原 384 检查点是这一网格的**子集**（落在 xi=01 平面，经 8→6 折叠后），其余 1080 格为新增的 xi=02..06 工况平面（可空/NA，引擎容忍）。

### 3.1 八域 → 六域折叠提案（保全部内容，按语义归并）

| 新域码 | 新域名 | 合并来源 | 子域（6）草案 |
|---|---|---|---|
| EM | 电磁性能 | 原 EM | 磁路 / 绕组 / 槽形 / 极槽 / 转矩 / 损耗 |
| TH | 热管理 | 原 TH | 温升 / 冷却 / 热点 / 热应力 / 绝缘 / 热平衡 |
| ME | 机械结构 | 原 ME | 转子 / 定子 / 轴承 / 轴系 / 振动 / 噪声 |
| MT | 材料选型 | 原 MT | 永磁 / 导磁 / 绝缘材 / 结构材 / 轴承材 / 散热材 |
| EC | 电气·控制·可靠 | 原 EF + 原 RELIAB | 驱动控制 / 保护 / 电气裕度 / 可靠模型 / 失效模式 / 容错 |
| CM | 成本·制造 | 原 COST + 原 MANU（整域 NA 保留） | 成本模型 / 工艺 / 公差 / 装配 / 质量 / 供应链 |

> 归并后原 8 域 64 个（域×子域）格子 → 36 格，**约 28 格需语义合并**（把被合并子域的检查点并入存活子域）。这是路径 A 唯一不可逆的内容取舍，须由工程专家拍板归并表。

### 3.2 id 重键示例

```
原：EM01C01（7 位，气隙磁密 Bg，strong）         → 新：EM010101（8 位 v2）
原：TH03C04（7 位，热点梯度）                    → 新：TH030404
原：COST02C03（7 位，整域 NA，毛坯成本）         → 新：CM020603（域码改 CM，NA 继承）
原：EF05C01（7 位，单点 NA）                     → 新：EC050501（域码改 EC，NA 继承）
```
`di=EM` `si=01` `ci=01` `xi=01` 解读：电磁域 · 第 1 子域(磁路) · 第 1 检查(达标性) · 第 1 工况(额定)。

---

## 4. 三种落地子方案（按风险/保真度权衡）

### A-α 最小重编码（**推荐先行**）
- 把现有 **384 检查点机械重键**为 8 位 v2 id，落在 6×6×6×6 网格的 **xi=01 平面**（经 8→6 折叠后约 216 存活格 + 合并损失 ~168 项）。
- 零引擎逻辑改动；只新增/替换一个剧本文件 + 注册 + 测试。
- **效果**：档位门控立刻生效（免费 3 卦 / 收费 4 卦）；但 1296 网格仅 xi=01 平面被填，覆盖率指标语义变化（见 §6）。
- 最快验证「收费档解锁 1296」是否成立。

### A-β 完整 1296 充实（A-α 的自然延伸）
- 在 A-α 基础上**补著 xi=02..06 工况平面**（额定/起动/过载/热稳态/瞬态/失效边界，约 +1080 新检查点）。
- 需工程专家 + 基线数据（§7）。内容最完整，真正填满 1296。
- 代价：最大内容著写量。

### A-γ 并行新著 v2（保真优先，零损失）
- **保留** `motor-design`(384) 作免费默认；**另著** `motor-design-v2`(1296) 由工程域**原生 6×6×6×6 重新设计**（非 384 机械派生）。
- 免费用 384（无 quad），收费/plus 显式 `script=motor-design-v2` 用 1296。
- 零内容损失，但需从零著 1296 格；且「单剧本三档」故事变成「双剧本显式切换」，与商业方案「单版本·三档功能分级」口径略有出入（需在方案文档里注明）。

**建议顺序**：先 A-α（验证门控 + 低风险），再按需 A-β 充实；A-γ 仅当「384 内容一字不能丢」且接受双剧本时采用。

---

## 5. 文件级改动清单（以 A-α 为例）

| 文件 | 动作 | 说明 |
|---|---|---|
| `lib/yijing/scripts/motor-design-v2.mjs` | **新增**（A-γ 同；A-α 可原位替换 `motor-design.mjs`） | 8 位 id 的 6×6×6×6 剧本；保留 `is_strong`/`weight`/`threshold_*`/`na` 原值；`sancai_mapping` 重写为 6 域；`hex_order` 显式声明 6 域序 |
| `lib/yijing/checkpoints.mjs` | 改 | `import motorDesignV2Script` + `registerBuiltinScript(...)`；`loadBaselines` 映射加 `'motor-design-v2'`；`DEFAULT_SCRIPT_ID` 视 A-α/A-γ 决定是否改 |
| `lib/yijing/baselines.mjs` | 改 | `BASELINE_FILES` 加 `'motor-design-v2': './baselines-motor-v2.json'`（A-α 可暂不生成，回落 0.5 并打 `basis_guard` 告警） |
| `tools/yijing/divine.mjs` | 小改 | `TOOL_PARAMS.script` 枚举加 `motor-design-v2`；第 450 行硬编码「384 爻」提示按 `structure.mode==='v2'` 改为「1296」 |
| `scripts/verify.mjs` | 改 | 场景 D 从「384」更新为「1296 (v2)」或保留 motor-design(384) + 新增 motor-design-v2(1296) 双场景 |
| `scripts/test_motor_design_v2.mjs` | **新增** | 见 §8 |
| `CHANGELOG.md` / `package.json` / `manifest.json` / `SKILL.md` | 改 | 版本 0.9.4 → **0.9.5**；补 Phase A 条目 |
| `docs/商业化三档授权与管理端方案-暂定.md` | 改 | §2.3 注明 motor-design 已接入 216/1296 门控 |

> 引擎层（`reviewer.mjs` / `quad-hexagram.mjs` / `aggregator.mjs` / `license.mjs` / `divine-quota.mjs`）**零改动**——既有 `structureModeOf`/`compactQuad`/强关联否决全部 id 无关，只要剧本 id 形态正确即自动生效。

---

## 6. 必须处理的语义迁移（易踩坑）

1. **覆盖率口径变化**：原 226/384（活跃/总）在 A-α 下变为「216 存活格中的活跃数 / 1296 总格」。verify 场景 D 的断言必须同步改，否则回归红。
2. **NA 继承**：`buildCheckpointDatabase` 的 NA 判定是 id 无关的（`naDomains.has(d.code) || naChecks.has(c.id)`，`checkpoints.mjs:76`）。折叠后 CM 域（原 COST+MANU）仍标 `na.domains:['CM']`；62 个单点 EF→EC 的 NA id 必须重键进 `na.checkpoints`。
3. **强关联否决**：`is_strong` 标志逐点保留即可，否决逻辑 id 无关。但 `veto_notes` / `script.veto` 里若硬编码了旧 id（如 `EM01C01`），需同步改为新 id（`EM010101`）。
4. **sancai_mapping 重写**：原 8 域三才 → 新 6 域三才（tian/di/ren 各 2）。
5. **卦①域卦只显示 6 域**：若保留 8 域不折叠，多出的 2 域只在 verdict 里算、四卦里消失（静默损失）——**所以 8→6 折叠是强制的**，不能偷懒。

---

## 7. 基线（baselines）步骤

v2 模式 `resolveQuadHexagram` 调 `loadBaselines(script_id)` 取分位阈值（`baselines.mjs:32`），缺则回落绝对 0.5 并在输出打 `basis_guard.guarded=true` 告警。

- **A-α 最低可行**：暂不生成基线，接受 `basis_guard` 告警（卦象用绝对 0.5 编码，仍可运行、仍受档位门控）。
- **生产级**：参照 `scripts/calibrate_stock_baselines.mjs` + `baselines-stock-v2*.json`，新增 `baselines-motor-v2.json`（及 L2/semantic 变体若启用子域级补分）。需要历史电机设计样本跑校准。

---

## 8. 测试计划（新增 `scripts/test_motor_design_v2.mjs`）

```
T1  structureModeOf(首非NA id) === 'v2'
T2  runYijingDivine({script:'motor-design-v2', ...}).quad_hexagram !== null
T3  free 档：compactQuad 输出 = 3 卦 + locked_dims=['爻位卦'] + upgrade_hint 含「1296」
T4  收费/plus 档：compactQuad 输出 = 4 卦（含 hex_xi）+ locked_dims 为空
T5  强关联否决仍触发（注入某 is_strong 检查点越界 → has_veto=true）
T6  NA 继承正确（CM 域整域 NA + 重键后的 62 单点 NA 不计入聚合分母）
T7  coverage 口径与 verify 场景 D 一致
T8  既有 9 套件回归零红（motor-design 384 剧本保留，Scenario D 不受影响）
```

---

## 9. 风险与回滚

| 风险 | 缓解 |
|---|---|
| 8→6 折叠丢失 ~44% 检查点语义 | 由工程专家审归并表；A-γ 可零损失但需双剧本 |
| 覆盖率/verify 断言失配 | §6.1 + T7/T8 双保险 |
| 档位门控误判 | T3/T4 直接断言 quad 层数；`maxQuadHexes` 逻辑不变 |
| 免费用户突然看到变化 | A-α 若原位替换 `motor-design` 会改变免费体验（免费仍只 3 卦，但卦内容变了）；建议 A-α 先用**新增并行** `motor-design-v2` 验证，稳定后再决定是否替换默认 |

**回滚**：本重构是纯增量（新增剧本文件 + 注册），git revert 单提交即可；引擎零改动意味着最坏情况不影响其它剧本。

---

## 10. 工作量估算（粗）

| 子方案 | 主要工作 | 估时 |
|---|---|---|
| A-α | 重键脚本 + 注册 + 测试 + 基线可选 | 0.5–1 天（脚本可由抽取器半自动生成，需人工审归并） |
| A-β | A-α + 1080 工况格著写 + 基线校准 | +3–5 天（依赖工程专家） |
| A-γ | 从零著 1296 格 v2 + 双剧本接线 | +5–8 天 |

> 半自动可行：`scripts/_extract_motor_design.py` 是 motor-design.mjs 的生成源（`motor-design.mjs:1` 注释），改抽取器输出 8 位 v2 id 即可批量重键，再人工补 6 域归并表。

---

## 11. 待你拍板（下一步授权）

1. **选子方案**：A-α（最小先行）/ A-β（完整充实）/ A-γ（并行新著保真）？
2. **若 A-α**：原位替换 `motor-design` 还是新增并行 `motor-design-v2`？（影响免费用户体验，建议先并行）
3. **八域→六域归并表**（§3.1）是否由你/工程专家确认，还是我先出机器建议稿？
4. **基线**：A-α 是否接受「暂用绝对 0.5 + basis_guard 告警」先行，还是必须同步出 `baselines-motor-v2.json`？

确认后我按选定子方案落地（默认建议：**A-α + 新增并行 motor-design-v2 + 暂用绝对 0.5 基线**，最快验证档位门控，且零回归风险）。
